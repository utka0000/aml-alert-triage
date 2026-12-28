"""The 'before' picture: threshold rules of the kind banks run today.

Thresholds come from how accounts behaved in the training days. To keep the
comparison fair, alerts are worked in order of each rule's past hit rate, which
is how a well-run team would prioritise them, rather than in arrival order.
"""

import numpy as np

from . import config

RULES = {
    "large_value": "Unusually large total value in one day",
    "many_senders": "Money received from unusually many accounts",
    "many_receivers": "Money sent to unusually many accounts",
    "rapid_movement": "Large sums received and passed on within three days",
    "near_threshold": "Repeated payments just under 10,000 US dollars",
    "currency_switch": "Unusually many currency exchanges",
}


class RulesEngine:
    def fit(self, frame):
        q = config.RULE_PERCENTILE
        value = frame.d1_in_usd + frame.d1_out_usd
        self.t = {
            "value": value.quantile(q),
            "senders": max(3, frame.d3_in_parties.quantile(q)),
            "receivers": max(3, frame.d3_out_parties.quantile(q)),
            "moved": np.minimum(frame.d3_in_usd, frame.d3_out_usd).quantile(q),
            "fx": max(1, frame.d3_fx_n.quantile(q)),
        }
        self.value_sorted = np.sort(value.to_numpy())
        hits = self.hits(frame)
        label = frame.label.to_numpy()
        # Smoothed so that a rule with very few alerts cannot jump the queue.
        base = label.mean()
        self.hit_rate = {
            r: float((label[hits[r]].sum() + 20 * base) / (hits[r].sum() + 20)) for r in RULES
        }
        return self

    def hits(self, f):
        t = self.t
        return {
            "large_value": (f.d1_in_usd + f.d1_out_usd >= t["value"]).to_numpy(),
            "many_senders": (f.d3_in_parties >= t["senders"]).to_numpy(),
            "many_receivers": (f.d3_out_parties >= t["receivers"]).to_numpy(),
            "rapid_movement": ((np.minimum(f.d3_in_usd, f.d3_out_usd) >= t["moved"])
                               & (f.pass_through >= 0.8)).to_numpy(),
            "near_threshold": (f.d3_near_10k_n >= 3).to_numpy(),
            "currency_switch": (f.d3_fx_n >= t["fx"]).to_numpy(),
        }

    def score(self, f):
        """0 when no rule fires. Otherwise best hit rate, then value as a tie-break."""
        hits = self.hits(f)
        best = np.max([np.where(hits[r], self.hit_rate[r], 0.0) for r in RULES], axis=0)
        value = (f.d1_in_usd + f.d1_out_usd).to_numpy()
        rank = np.searchsorted(self.value_sorted, value) / len(self.value_sorted)
        return np.where(best > 0, best + 1e-6 * rank, 0.0)
