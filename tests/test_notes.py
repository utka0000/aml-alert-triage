import types

import pytest

from aml_triage import notes


def tx(i, s, t, usd):
    return {"id": f"T{i}", "time": f"2022-09-0{i} 10:00", "from": s, "to": t, "amount_paid": usd,
            "currency_paid": "US Dollar", "amount_received": usd, "currency_received": "US Dollar",
            "usd": usd, "method": "ACH"}


EVIDENCE = {"alert_id": "A1", "account": "001-8000AAAA0", "alert_date": "2022-09-02", "why_flagged": [],
            "rules_triggered": [], "transactions_not_shown": 0, "links": [],
            "transactions": [tx(1, "002-8000BBBB0", "001-8000AAAA0", 12500.0),
                             tx(2, "001-8000AAAA0", "003-8000CCCC0", 12100.5)]}


def problems(text, ids):
    return notes.check({"statements": [{"text": text, "transaction_ids": ids}]}, EVIDENCE)[0]


def test_supported_statement_passes():
    assert problems("Received 12,500.00 US Dollar from 002-8000BBBB0 on 2022-09-01.", ["T1"]) == []
    assert problems("Total of 24,600.50 US Dollar moved.", ["T1", "T2"]) == []


@pytest.mark.parametrize("text,ids,expected", [
    ("Money moved.", [], "cites no real transaction"),
    ("Money moved.", ["T9"], "do not exist"),
    ("Received 99,000.00 US Dollar.", ["T1"], "amount 99,000.00"),
    ("Received 12,100.50 US Dollar.", ["T1"], "amount 12,100.50"),
    ("Paid 009-8000DDDD0.", ["T1"], "account 009-8000DDDD0"),
    ("Happened on 2022-09-05.", ["T1"], "date 2022-09-05"),
])
def test_unsupported_statement_is_flagged(text, ids, expected):
    assert any(expected in p for p in problems(text, ids))


def test_template_notes_pass_their_own_check():
    note = notes.draft_with_template(EVIDENCE)
    assert note["statements"] and not any(notes.check(note, EVIDENCE))


def test_claude_drafter_uses_reply_and_rejects_bad_stops():
    pytest.importorskip("anthropic")
    reply = {"headline": "h", "statements": [{"text": "x", "transaction_ids": ["T1"]}],
             "pattern": "unclear", "recommendation": "close", "reason_for_recommendation": "r",
             "open_questions": []}
    sent = {}

    def client(stop):
        def parse(**kw):
            sent.update(kw)
            return types.SimpleNamespace(stop_reason=stop, model="m", parsed_output=kw["output_format"](**reply))
        return types.SimpleNamespace(beta=types.SimpleNamespace(messages=types.SimpleNamespace(parse=parse)))

    assert notes.draft_with_claude(EVIDENCE, client("end_turn"))["drafted_by"] == "m"
    assert "12500.0" in sent["messages"][0]["content"]
    with pytest.raises(RuntimeError, match="refusal"):
        notes.draft_with_claude(EVIDENCE, client("refusal"))
