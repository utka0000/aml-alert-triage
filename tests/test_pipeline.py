import json

import numpy as np
import pandas as pd
import pytest

from aml_triage import config, data, evaluate, evidence, features, model
from aml_triage.rules import RULES, RulesEngine


def write_csv(path, rows):
    head = ("Timestamp,From Bank,Account,To Bank,Account,Amount Received,Receiving Currency,"
            "Amount Paid,Payment Currency,Payment Format,Is Laundering\n")
    path.write_text(head + "".join(",".join(map(str, r)) + "\n" for r in rows))


def pay(day, s, t, usd=100.0, bad=0, fmt="ACH"):
    return (f"2022/09/{day:02d} 10:00", "001", s, "002", t, usd, "US Dollar", usd, "US Dollar", fmt, bad)


def build(tmp_path, rows):
    write_csv(tmp_path / "x.csv", rows)
    con = data.connect()
    info = data.load(con, tmp_path / "x.csv")
    features.build(con)
    return con, info, features.load_frame(con).set_index(["acct", "day"])


def test_thin_tail_is_dropped(practice):
    _, info, _ = practice
    assert info["days"] == 10
    assert info["dropped_tail_transactions"] == info["dropped_tail_laundering"] == 15


def test_split_is_in_time_order_without_overlap():
    train, val, test = data.splits(10)
    assert max(train) < min(val) <= max(val) < min(test)
    with pytest.raises(ValueError):
        data.splits(4)


def test_currency_rates_are_recovered(practice):
    rates = dict(practice[0].execute("SELECT ccy, usd_rate FROM fx").fetchall())
    assert rates["Euro"] == pytest.approx(1.17, rel=0.01)
    assert rates["Yen"] == pytest.approx(0.0095, rel=0.01)


def test_features_ignore_the_future(tmp_path):
    past = [pay(1, "AA", "BB"), pay(2, "BB", "CC"), pay(3, "CC", "AA")]
    future = [pay(4, "AA", "DD", 9999, 1), pay(4, "EE", "AA", 5000, 1)]
    (tmp_path / "a").mkdir()
    (tmp_path / "b").mkdir()
    _, _, short = build(tmp_path / "a", past)
    _, _, long = build(tmp_path / "b", past + future)
    long = long[long.index.get_level_values("day") <= 2]
    pd.testing.assert_frame_equal(short.sort_index(), long.sort_index(), check_dtype=False)


def test_network_shapes(tmp_path):
    def p(s, t, d=1):
        return (f"2022/09/{d:02d} 10:00", "001", s, "001", t, 10.0, "US Dollar", 10.0, "US Dollar", "ACH", 0)

    _, _, f = build(tmp_path, [p("A", "B"), p("B", "C"), p("C", "A"),
                               p("S", "M1"), p("S", "M2"), p("M1", "G"), p("M2", "G")])
    assert f.loc[("001-A", 0), "loops3"] == 1
    assert f.loc[("001-S", 0), "split_from"] == 2
    assert f.loc[("001-M1", 0), "split_via"] == 1
    assert f.loc[("001-G", 0), "split_to"] == 2
    assert f.loc[("001-S", 0), "loops3"] == 0


def test_label_is_not_a_feature(practice):
    names = features.feature_names(practice[2])
    assert not any("launder" in n or n == "label" for n in names)


def test_workload_is_respected():
    f = pd.DataFrame({"day": [1] * 5 + [2] * 5})
    s = np.array([5, 4, 3, 2, 1, 0, 0, 0, 0, 9.0])
    mask = evaluate.top_per_day(f, s, 3)
    assert mask.tolist() == [True, True, True, False, False, False, False, False, False, True]


def test_model_beats_chance_and_evidence_hides_the_answer(practice):
    con, info, frame = practice
    tr, va, te = (frame[frame.day.isin(d)].reset_index(drop=True) for d in data.splits(info["days"]))
    names = features.feature_names(frame)
    booster = model.train(tr, va, names)
    score = booster.predict(te[names])
    links = evaluate.laundering_links(con, data.splits(info["days"])[2])
    got = evaluate.queue_metrics(te, evaluate.top_per_day(te, score, 100), links)
    assert got["precision"] > 5 * te.label.mean()
    assert got["reviewed"] == 200
    row = te.loc[int(np.argmax(score))]
    engine = RulesEngine().fit(tr)
    rules = [r for r in RULES if engine.hits(te)[r][row.name]]
    ev, outcome = evidence.collect(con, {
        "alert_id": "A1", "acct": row.acct, "day": row.day, "rules": rules,
        "reasons": model.reasons(booster, te.loc[[row.name]], names)[0]})
    assert "launder" not in json.dumps(ev).lower()
    assert set(outcome) == {"laundering", "laundering_transactions"}


def test_every_feature_has_a_plain_name(practice):
    for n in features.feature_names(practice[2]):
        assert evidence.explain(n)


def test_config_headline_is_reported():
    assert config.REVIEWS_PER_DAY in config.WORKLOADS
