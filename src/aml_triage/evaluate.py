"""Compare review queues at the same investigator workload."""

import numpy as np
import pandas as pd

from . import config


def top_per_day(frame, score, k):
    """Boolean mask of the k highest-scored account-days on each day."""
    s = pd.Series(np.asarray(score), index=frame.index)
    # A zero score means "no alert", so a rules queue may be shorter than k.
    rank = s.where(s > 0).groupby(frame.day).rank(method="first", ascending=False)
    return (rank <= k).to_numpy()


def laundering_links(con, days):
    """(tx_id, acct, day) for both sides of each laundering transaction."""
    return con.execute(f"""
        SELECT tx_id, unnest([src, dst]) AS acct, day FROM tx
        WHERE is_laundering = 1 AND NOT is_self AND day IN ({','.join(map(str, days))})
    """).df()


def queue_metrics(frame, mask, links):
    reviewed = frame.loc[mask, ["acct", "day", "label"]]
    hits = links.merge(reviewed[["acct", "day"]], on=["acct", "day"])
    total = links.tx_id.nunique()
    n = len(reviewed)
    true = int(reviewed.label.sum())
    return {
        "reviewed": n, "true_alerts": true, "false_alerts": n - true,
        "precision": true / n if n else 0.0,
        "laundering_tx_caught": int(hits.tx_id.nunique()),
        "laundering_tx_total": int(total),
        "laundering_tx_recall": hits.tx_id.nunique() / total if total else 0.0,
    }


def recall_gap_interval(frame, mask_a, mask_b, links, draws=1000):
    """95% bootstrap interval for recall(a) - recall(b), resampling laundering transactions."""
    keys = frame[["acct", "day"]].assign(a=mask_a, b=mask_b)
    tx = links.merge(keys, on=["acct", "day"], how="left").groupby("tx_id")[["a", "b"]].max()
    diff = tx.a.astype(float).to_numpy() - tx.b.astype(float).to_numpy()
    rng = np.random.default_rng(config.SEED)
    sims = [diff[rng.integers(0, len(diff), len(diff))].mean() for _ in range(draws)]
    return [float(x) for x in np.percentile(sims, [2.5, 97.5])]
