"""Load IBM's transaction file into DuckDB and standardise it."""

from pathlib import Path

import duckdb

from . import config

COLUMNS = {
    "ts": "VARCHAR", "from_bank": "VARCHAR", "from_account": "VARCHAR",
    "to_bank": "VARCHAR", "to_account": "VARCHAR",
    "amount_received": "DOUBLE", "receiving_currency": "VARCHAR",
    "amount_paid": "DOUBLE", "payment_currency": "VARCHAR",
    "payment_format": "VARCHAR", "is_laundering": "INTEGER",
}


def connect(path=":memory:"):
    return duckdb.connect(str(path))


def load(con, csv_path):
    """Create `tx` (one row per transaction) and `fx` (implied rates to USD)."""
    csv_path = Path(csv_path)
    if not csv_path.exists():
        raise FileNotFoundError(f"{csv_path} not found. See 'Get the data' in the README.")
    con.execute(
        "CREATE OR REPLACE TABLE raw AS SELECT row_number() OVER () AS tx_id, * "
        "FROM read_csv(?, header=false, skip=1, columns=?, parallel=false)",
        [str(csv_path), COLUMNS],
    )
    # The file has no rate table, so rates come from its own currency exchanges.
    con.execute("""
        CREATE OR REPLACE TABLE fx AS
        SELECT ccy, median(rate) AS usd_rate FROM (
            SELECT payment_currency AS ccy, amount_received / amount_paid AS rate FROM raw
            WHERE receiving_currency = 'US Dollar' AND payment_currency <> 'US Dollar'
              AND amount_paid > 1 AND amount_received > 1
            UNION ALL
            SELECT receiving_currency, amount_paid / amount_received FROM raw
            WHERE payment_currency = 'US Dollar' AND receiving_currency <> 'US Dollar'
              AND amount_paid > 1 AND amount_received > 1
        ) GROUP BY ccy
        UNION ALL SELECT 'US Dollar', 1.0
    """)
    missing = con.execute("""
        SELECT DISTINCT payment_currency FROM raw
        WHERE payment_currency NOT IN (SELECT ccy FROM fx)
    """).fetchall()
    if missing:
        raise ValueError(f"No implied USD rate for: {[m[0] for m in missing]}")
    con.execute("""
        CREATE OR REPLACE TABLE tx AS
        WITH t AS (
            SELECT *, strptime(ts, '%Y/%m/%d %H:%M') AS t FROM raw
        )
        SELECT tx_id, t AS ts, date_diff('day', (SELECT min(t)::DATE FROM t), t::DATE) AS day,
               from_bank || '-' || from_account AS src, to_bank || '-' || to_account AS dst,
               from_bank, to_bank, amount_paid, payment_currency,
               amount_received, receiving_currency, amount_paid * usd_rate AS usd,
               payment_format, payment_currency <> receiving_currency AS is_fx,
               from_bank = to_bank AND from_account = to_account AS is_self,
               is_laundering
        FROM t JOIN fx ON payment_currency = ccy
    """)
    con.execute("DROP TABLE raw")
    last = con.execute("""
        WITH v AS (SELECT day, count(*) n FROM tx GROUP BY day)
        SELECT max(day) FROM v WHERE n >= ? * (SELECT max(n) FROM v)
    """, [config.MIN_DAY_VOLUME_SHARE]).fetchone()[0]
    tail = con.execute(
        "SELECT count(*), coalesce(sum(is_laundering), 0) FROM tx WHERE day > ?", [last]
    ).fetchone()
    con.execute("DELETE FROM tx WHERE day > ?", [last])
    n, bad, d0 = con.execute(
        "SELECT count(*), sum(is_laundering), min(ts)::DATE::VARCHAR FROM tx").fetchone()
    return {
        "transactions": n, "laundering_transactions": int(bad),
        "first_day": d0, "days": last + 1,
        "dropped_tail_transactions": tail[0], "dropped_tail_laundering": int(tail[1]),
    }


def splits(days):
    """Split day numbers in time order: train, validation, test."""
    test0 = days - config.TEST_DAYS
    val0 = test0 - config.VAL_DAYS
    if val0 <= config.WARMUP_DAYS:
        raise ValueError(f"Need more than {days} days of data")
    return (list(range(config.WARMUP_DAYS, val0)), list(range(val0, test0)),
            list(range(test0, days)))
