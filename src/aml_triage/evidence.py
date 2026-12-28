"""Collect what an investigator, or the note drafter, needs to judge one alert.

The dataset's laundering label is deliberately left out of the evidence. It is
returned separately and shown only after a decision has been made.
"""

from . import config
from .rules import RULES

MAX_TRANSACTIONS = 30

LABELS = {
    "parties": "number of counterparties", "banks": "number of counterparty banks",
    "max_usd": "largest single payment", "usd": "total value", "n": "number of payments",
}


def explain(feature):
    """Plain-English name for a model feature."""
    fixed = {
        "pass_through": "Similar amounts coming in and going out over three days",
        "active_days": "Number of days active in the last three",
        "two_way_parties": "Counterparties it both pays and is paid by",
        "loops3": "Money returning to the account through two others",
        "split_from": "Sends to one account through several middlemen",
        "split_via": "Acts as a middleman between the same two accounts",
        "split_to": "Receives from one account through several middlemen",
        "nb_fan_in_avg": "Counterparties' typical number of senders",
        "nb_fan_in_max": "A counterparty with many senders",
        "nb_fan_out_avg": "Counterparties' typical number of receivers",
        "nb_fan_out_max": "A counterparty with many receivers",
    }
    if feature in fixed:
        return fixed[feature]
    window, rest = feature.split("_", 1)
    when = "on the alert day" if window == "d1" else "over three days"
    if rest.startswith("share_"):
        fmt = rest[6:].replace("_", " ")
        return f"Share of payments made by {fmt.upper() if fmt == 'ach' else fmt} {when}"
    for d, word in (("in_", "Incoming"), ("out_", "Outgoing")):
        if rest.startswith(d):
            return f"{word}: {LABELS[rest[len(d):]]} {when}"
    other = {"fx_n": "Currency exchanges", "currencies": "Number of currencies used",
             "near_10k_n": "Payments just under 10,000 US dollars",
             "night_share": "Share of payments between midnight and 6 am",
             "amount_spread": "How much payment amounts vary"}
    return f"{other[rest]} {when}"


def collect(con, alert):
    """`alert` has acct, day, score, reasons and rules. Returns (evidence, outcome)."""
    acct, day = alert["acct"], int(alert["day"])
    rows = con.execute(f"""
        SELECT tx_id, strftime(ts, '%Y-%m-%d %H:%M') AS time, src, dst, amount_paid,
               payment_currency, amount_received, receiving_currency, usd, payment_format,
               is_laundering, day
        FROM tx WHERE NOT is_self AND (src = $a OR dst = $a)
          AND day BETWEEN {day - config.WINDOW_DAYS + 1} AND {day}
        ORDER BY (day = {day}) DESC, usd DESC, tx_id
    """, {"a": acct}).df()
    shown = rows.head(MAX_TRANSACTIONS).sort_values(["time", "tx_id"]).reset_index(drop=True)
    transactions = [{
        "id": f"T{i + 1}", "time": r.time, "from": r.src, "to": r.dst,
        "amount_paid": round(r.amount_paid, 2), "currency_paid": r.payment_currency,
        "amount_received": round(r.amount_received, 2), "currency_received": r.receiving_currency,
        "usd": round(r.usd, 2), "method": r.payment_format,
    } for i, r in enumerate(shown.itertuples())]
    parties = sorted({t["from"] for t in transactions} | {t["to"] for t in transactions})
    links = con.execute(f"""
        SELECT src, dst, count(*) AS n, round(sum(usd), 2) AS usd FROM tx
        WHERE NOT is_self AND day BETWEEN {day - config.WINDOW_DAYS + 1} AND {day}
          AND src IN (SELECT unnest($p)) AND dst IN (SELECT unnest($p))
        GROUP BY src, dst ORDER BY src, dst
    """, {"p": parties}).df()
    evidence = {
        "alert_id": alert["alert_id"], "account": acct,
        "alert_date": con.execute("SELECT max(ts)::DATE::VARCHAR FROM tx WHERE day = ?", [day]).fetchone()[0],
        "why_flagged": [explain(f) for f in alert["reasons"]],
        "rules_triggered": [RULES[r] for r in alert["rules"]],
        "transactions": transactions,
        "transactions_not_shown": int(len(rows) - len(shown)),
        "links": [{"from": r.src, "to": r.dst, "count": int(r.n), "usd": float(r.usd)}
                  for r in links.itertuples()],
    }
    bad = {t["id"] for t, r in zip(transactions, shown.itertuples()) if r.is_laundering}
    outcome = {"laundering": bool(rows[rows.day == day].is_laundering.any()),
               "laundering_transactions": sorted(bad, key=lambda x: int(x[1:]))}
    return evidence, outcome
