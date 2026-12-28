"""Command line: python -m aml_triage {sample,run,notes}"""

import argparse
import json
from pathlib import Path

import pandas as pd

from . import config, data, evaluate, evidence, features, model, notes, report, sample
from .rules import RULES, RulesEngine

WORK = Path("work")


def cmd_sample(args):
    path = Path(args.out)
    path.parent.mkdir(parents=True, exist_ok=True)
    print(f"Wrote {sample.generate(path):,} practice transactions to {path}")


def cmd_run(args):
    WORK.mkdir(exist_ok=True)
    db = WORK / "triage.duckdb"
    db.unlink(missing_ok=True)
    con = data.connect(db)
    print("Loading transactions")
    info = data.load(con, args.data)
    print(f"  {info['transactions']:,} transactions over {info['days']} days; dropped "
          f"{info['dropped_tail_transactions']:,} in the thin tail")
    print("Building features")
    features.build(con)
    frame = features.load_frame(con)
    train_days, val_days, test_days = data.splits(info["days"])
    train, val, test = (frame[frame.day.isin(d)].reset_index(drop=True)
                        for d in (train_days, val_days, test_days))
    names = features.feature_names(frame)
    no_format = [n for n in names if "_share_" not in n]
    print(f"Training on {len(train):,} account-days, testing on {len(test):,}")
    engine = RulesEngine().fit(train)
    booster = model.train(train, val, names)
    ablated = model.train(train, val, no_format)

    rule_score = engine.score(test)
    model_score = booster.predict(test[names])
    scores = {
        "rules": rule_score,
        "rules_reranked": pd.Series(model_score).where(rule_score > 0, 0.0).to_numpy(),
        "model": model_score,
        "model_no_format": ablated.predict(test[no_format]),
    }
    links = evaluate.laundering_links(con, test_days)
    workloads = {}
    for k in config.WORKLOADS:
        masks = {q: evaluate.top_per_day(test, s, k) for q, s in scores.items()}
        workloads[str(k)] = {q: evaluate.queue_metrics(test, m, links) for q, m in masks.items()}
        if k == config.REVIEWS_PER_DAY:
            gap = evaluate.recall_gap_interval(test, masks["model"], masks["rules"], links)
    metrics = {
        "source": "generated practice data" if args.practice else Path(args.data).name,
        "data": info, "train_days": train_days, "val_days": val_days, "test_days": test_days,
        "account_days": {"train": len(train), "val": len(val), "test": len(test)},
        "test_true_rate": float(test.label.mean()),
        "rule_alerts_on_test_days": int((rule_score > 0).sum()),
        "rule_thresholds": {k: float(v) for k, v in engine.t.items()},
        "trees": booster.best_iteration,
        "headline_reviews_per_day": config.REVIEWS_PER_DAY,
        "recall_gap_model_minus_rules_95ci": gap,
        "workloads": workloads,
        "top_features": [n for _, n in sorted(zip(-booster.feature_importance("gain"), names))[:15]],
    }
    report.write(metrics, Path(args.out))
    booster.save_model(str(WORK / "model.txt"))
    hits = pd.DataFrame(engine.hits(test))
    queue = test[["acct", "day"]].assign(
        score=model_score, rules=[[r for r in RULES if h[r]] for h in hits.to_dict("records")])
    test.assign(score=model_score).to_parquet(WORK / "test.parquet")
    queue.to_parquet(WORK / "queue.parquet")
    (WORK / "source.json").write_text(json.dumps(metrics["source"]))
    con.close()
    print(report.table(metrics))


def cmd_notes(args):
    import lightgbm as lgb

    con = data.connect(WORK / "triage.duckdb")
    test = pd.read_parquet(WORK / "test.parquet")
    queue = pd.read_parquet(WORK / "queue.parquet")
    booster = lgb.Booster(model_file=str(WORK / "model.txt"))
    # Spread the cases down the day's queue so the demo is not only easy wins.
    day = test.day.max()
    ranked = test[test.day == day].sort_values("score", ascending=False)
    step = max(1, min(config.REVIEWS_PER_DAY, len(ranked)) // args.n)
    picked = ranked.iloc[: step * args.n : step]
    why = model.reasons(booster, picked, booster.feature_name())
    cases = []
    for n, (idx, row) in enumerate(picked.iterrows()):
        alert = {"alert_id": f"A{n * step + 1:04d}", "acct": row.acct, "day": row.day,
                 "reasons": why[n], "rules": list(queue.rules[idx])}
        ev, outcome = evidence.collect(con, alert)
        note = (notes.draft_with_claude(ev) if args.drafter == "claude"
                else notes.draft_with_template(ev))
        cases.append({"rank": n * step + 1, "score": round(float(row.score), 4), "evidence": ev,
                      "note": note, "checks": notes.check(note, ev), "outcome": outcome})
        print(f"  {alert['alert_id']} drafted")
    share = notes.grounded_share(cases)
    result = {"source": json.loads((WORK / "source.json").read_text()), "drafter": args.drafter,
              "statements_passing_checks": share, "queue_size": config.REVIEWS_PER_DAY, "cases": cases}
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("window.TRIAGE = " + json.dumps(result, indent=1) + ";\n")
    print(f"Wrote {len(cases)} cases to {out}. Statements passing checks: {share:.1%}")


def main():
    p = argparse.ArgumentParser(prog="aml_triage", description=__doc__)
    sub = p.add_subparsers(required=True)
    s = sub.add_parser("sample", help="generate practice data")
    s.add_argument("--out", default="data/practice.csv")
    s.set_defaults(func=cmd_sample)
    r = sub.add_parser("run", help="build features, train and compare with the rules engine")
    r.add_argument("--data", required=True)
    r.add_argument("--out", default="reports")
    r.add_argument("--practice", action="store_true", help="label the output as practice data")
    r.set_defaults(func=cmd_run)
    n = sub.add_parser("notes", help="draft case notes for alerts in the queue")
    n.add_argument("--n", type=int, default=20)
    n.add_argument("--drafter", choices=["template", "claude"], default="template")
    n.add_argument("--out", default="docs/cases.js")
    n.set_defaults(func=cmd_notes)
    args = p.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
