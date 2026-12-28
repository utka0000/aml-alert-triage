"""Draft case notes and check every statement against the evidence.

Two drafters share one format:
  claude    a language model writes the note (needs credentials)
  template  fixed sentences, no AI, so the project runs offline

Whoever drafts the note, `check` tests it afterwards. A failed statement is
flagged to the investigator and never silently removed.
"""

import json
import re
from typing import Literal

from . import config

PATTERNS = Literal["collection", "distribution", "pass_through", "loop", "split_and_merge",
                   "unclear", "ordinary_activity"]
RECOMMENDATIONS = Literal["escalate", "ask_for_information", "close"]

SYSTEM = """You draft case notes for bank investigators reviewing possible money laundering.
An investigator checks your draft against the evidence and makes the decision, so accuracy \
matters more than persuasion.

Use only the evidence supplied. Being flagged is not proof: describe what the transactions show, \
including anything that points to an ordinary explanation, and do not state that a crime took place.

Write 3 to 6 statements, each a single factual claim, listing the IDs of every transaction it \
relies on. Write amounts with thousands separators and the currency name, such as \
"12,500.00 US Dollar", exactly as they appear in the evidence, or as the exact total of the cited \
transactions in one currency. Write accounts and dates exactly as they appear. The evidence may \
leave out some transactions; transactions_not_shown gives the number.

In open_questions, list what the investigator would need to find out that the evidence cannot show."""


def _schema():
    from pydantic import BaseModel

    class Statement(BaseModel):
        text: str
        transaction_ids: list[str]

    class CaseNote(BaseModel):
        headline: str
        statements: list[Statement]
        pattern: PATTERNS
        recommendation: RECOMMENDATIONS
        reason_for_recommendation: str
        open_questions: list[str]

    return CaseNote


def draft_with_claude(evidence, client=None, model=config.LLM_MODEL):
    import anthropic

    client = client or anthropic.Anthropic()
    response = client.beta.messages.parse(
        model=model, max_tokens=16000,
        thinking={"type": "adaptive"}, output_config={"effort": "medium"},
        # If a safety filter declines, the API retries on another Claude model.
        betas=["server-side-fallback-2026-07-01"], fallbacks="default",
        system=SYSTEM,
        messages=[{"role": "user", "content": "Evidence:\n" + json.dumps(evidence, indent=1)}],
        output_format=_schema(),
    )
    if response.stop_reason != "end_turn" or response.parsed_output is None:
        raise RuntimeError(f"no usable note for {evidence['alert_id']}: {response.stop_reason}")
    note = response.parsed_output.model_dump()
    if not note["statements"]:
        raise RuntimeError(f"no usable note for {evidence['alert_id']}: it has no statements")
    return {**note, "drafted_by": response.model}


def draft_with_template(evidence):
    acct, tx = evidence["account"], evidence["transactions"]
    received = [t for t in tx if t["to"] == acct]
    sent = [t for t in tx if t["from"] == acct]
    statements = []

    def add(text, items):
        statements.append({"text": text, "transaction_ids": [t["id"] for t in items]})

    # With very busy accounts only the largest payments are in the evidence.
    who = "Among the payments shown, the account" if evidence["transactions_not_shown"] else "The account"

    def plural(n, word):
        return f"{n} {word}{'' if n == 1 else 's'}"

    for items, side, verb, prep in ((received, "from", "received", "from"), (sent, "to", "sent", "to")):
        if items:
            total = sum(t["usd"] for t in items)
            add(f"{who} {verb} {plural(len(items), 'payment')} {prep} "
                f"{plural(len({t[side] for t in items}), 'account')}, worth {total:,.2f} US Dollar in total.", items)
    big = max(tx, key=lambda t: t["usd"])
    add(f"The largest payment shown was {big['amount_paid']:,.2f} {big['currency_paid']} "
        f"from {big['from']} to {big['to']} by {big['method']}.", [big])
    n_in, n_out = len({t["from"] for t in received}), len({t["to"] for t in sent})
    if n_in >= 3 and n_in > 2 * n_out:
        pattern = "collection"
    elif n_out >= 3 and n_out > 2 * n_in:
        pattern = "distribution"
    elif received and sent:
        pattern = "pass_through"
    else:
        pattern = "unclear"
    return {
        "headline": f"{plural(len(tx), 'payment')} reviewed for account {acct}",
        "statements": statements, "pattern": pattern, "recommendation": "ask_for_information",
        "reason_for_recommendation": "Template drafts do not weigh evidence, so the investigator decides.",
        "open_questions": ["Who owns this account, and is this activity normal for them?",
                           "What is the relationship with the counterparties?"],
        "drafted_by": "template",
    }


AMOUNT = re.compile(r"\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d{2}\b")
ACCOUNT = re.compile(r"\b\d+-[0-9A-F]{6,}\b")
DATE = re.compile(r"\b\d{4}-\d{2}-\d{2}\b")


def _amounts_available(cited):
    """Single amounts and totals of the cited payments, by currency and direction."""
    values = set()
    for t in cited:
        values |= {t["amount_paid"], t["amount_received"], t["usd"]}
    groups = [cited]
    for key in ("from", "to"):
        groups += [[t for t in cited if t[key] == a] for a in {t[key] for t in cited}]
    for g in groups:
        values.add(sum(t["usd"] for t in g))
        for ccy in {t["currency_paid"] for t in g}:
            values.add(sum(t["amount_paid"] for t in g if t["currency_paid"] == ccy))
        for ccy in {t["currency_received"] for t in g}:
            values.add(sum(t["amount_received"] for t in g if t["currency_received"] == ccy))
    return values


def check(note, evidence):
    """List the problems found in each statement. An empty list means it passed.

    Confirms that cited transactions exist and that amounts, accounts and dates
    match them. It cannot judge wording, counts or interpretation, which is why
    a person signs off every note.
    """
    by_id = {t["id"]: t for t in evidence["transactions"]}
    results = []
    for s in note["statements"]:
        problems = []
        cited = [by_id[i] for i in s["transaction_ids"] if i in by_id]
        unknown = [i for i in s["transaction_ids"] if i not in by_id]
        if unknown:
            problems.append(f"cites transactions that do not exist: {', '.join(unknown)}")
        if not cited:
            problems.append("cites no real transaction")
        else:
            available = _amounts_available(cited)
            for m in AMOUNT.findall(s["text"]):
                v = float(m.replace(",", ""))
                if not any(abs(v - a) <= 0.011 for a in available):
                    problems.append(f"amount {m} does not match the cited transactions")
            known = {evidence["account"]} | {t[k] for t in cited for k in ("from", "to")}
            problems += [f"account {a} is not in the cited transactions"
                         for a in ACCOUNT.findall(s["text"]) if a not in known]
            days = {t["time"][:10] for t in cited}
            problems += [f"date {d} does not match the cited transactions"
                         for d in DATE.findall(s["text"]) if d not in days]
        results.append(problems)
    return results


def grounded_share(cases):
    checks = [p for c in cases for p in c["checks"]]
    return sum(not p for p in checks) / len(checks) if checks else 0.0
