"""Describe each account on each active day, using only that day and the days before it."""

from . import config

FORMATS = ["ACH", "Cheque", "Credit Card", "Wire", "Cash", "Bitcoin", "Reinvestment"]


def slug(fmt):
    return fmt.lower().replace(" ", "_")


def _aggregates(prefix, where):
    f = f"FILTER (WHERE {where})" if where else ""

    def flt(extra):
        return f"FILTER (WHERE {' AND '.join(x for x in (where, extra) if x)})"

    parts = []
    for d in ("out", "in"):
        c = f"dir = '{d}'"
        parts += [
            f"count(*) {flt(c)} AS {prefix}_{d}_n",
            f"coalesce(sum(usd) {flt(c)}, 0) AS {prefix}_{d}_usd",
            f"coalesce(max(usd) {flt(c)}, 0) AS {prefix}_{d}_max_usd",
            f"count(DISTINCT cp) {flt(c)} AS {prefix}_{d}_parties",
            f"count(DISTINCT cp_bank) {flt(c)} AS {prefix}_{d}_banks",
        ]
    parts += [f"avg((payment_format = '{x}')::INT) {f} AS {prefix}_share_{slug(x)}" for x in FORMATS]
    parts += [
        f"count(*) {flt('is_fx')} AS {prefix}_fx_n",
        f"count(DISTINCT payment_currency) {f} AS {prefix}_currencies",
        f"count(*) {flt('usd BETWEEN 8000 AND 9999.99')} AS {prefix}_near_10k_n",
        f"avg((hour(ts) < 6)::INT) {f} AS {prefix}_night_share",
        f"coalesce(stddev_pop(usd) {f} / nullif(avg(usd) {f}, 0), 0) AS {prefix}_amount_spread",
    ]
    return ",\n".join(parts)


def build(con):
    """Create `account_day`: features, label and key for every account active that day."""
    w = config.WINDOW_DAYS
    last = con.execute("SELECT max(day) FROM tx").fetchone()[0]
    con.execute("""
        CREATE OR REPLACE TEMP TABLE legs AS
        SELECT tx_id, day, ts, src AS acct, dst AS cp, to_bank AS cp_bank, 'out' AS dir,
               usd, payment_format, payment_currency, is_fx, is_laundering
        FROM tx WHERE NOT is_self
        UNION ALL
        SELECT tx_id, day, ts, dst, src, from_bank, 'in',
               usd, payment_format, payment_currency, is_fx, is_laundering
        FROM tx WHERE NOT is_self
    """)
    con.execute("DROP TABLE IF EXISTS account_day")
    for d in range(last + 1):
        _build_day(con, d, d - w + 1, first=(d == 0))


def _build_day(con, d, start, first):
    con.execute(f"CREATE OR REPLACE TEMP TABLE win AS SELECT * FROM legs WHERE day BETWEEN {start} AND {d}")
    con.execute("CREATE OR REPLACE TEMP TABLE edges AS SELECT DISTINCT acct AS s, cp AS t FROM win WHERE dir = 'out'")
    con.execute("""
        CREATE OR REPLACE TEMP TABLE degree AS
        SELECT acct, count(DISTINCT cp) FILTER (WHERE dir = 'out') AS fan_out,
               count(DISTINCT cp) FILTER (WHERE dir = 'in') AS fan_in
        FROM win GROUP BY acct
    """)
    con.execute(f"""
        CREATE OR REPLACE TEMP TABLE small AS
        SELECT e.* FROM edges e
        JOIN degree a ON a.acct = e.s AND a.fan_out <= {config.MAX_HUB_DEGREE}
        JOIN degree b ON b.acct = e.t AND b.fan_in <= {config.MAX_HUB_DEGREE}
    """)
    con.execute("""
        CREATE OR REPLACE TEMP TABLE paths AS
        SELECT a.s AS a, a.t AS b, b.t AS c FROM small a JOIN small b ON a.t = b.s
        WHERE a.s <> b.t
    """)
    # Loops of three: money leaves A and returns through two other accounts.
    con.execute("""
        CREATE OR REPLACE TEMP TABLE loops AS
        SELECT p.a AS acct, count(*) AS loops3 FROM paths p
        JOIN small e ON e.s = p.c AND e.t = p.a GROUP BY p.a
    """)
    # Split-and-merge: the same two accounts linked through two or more middlemen.
    con.execute("""
        CREATE OR REPLACE TEMP TABLE merges AS
        SELECT a, c, count(*) AS via FROM paths GROUP BY a, c HAVING count(*) >= 2
    """)
    con.execute("""
        CREATE OR REPLACE TEMP TABLE merge_roles AS
        SELECT acct, sum(src_) AS split_from, sum(mid_) AS split_via, sum(dst_) AS split_to FROM (
            SELECT a AS acct, via AS src_, 0 AS mid_, 0 AS dst_ FROM merges
            UNION ALL SELECT c, 0, 0, via FROM merges
            UNION ALL SELECT p.b, 0, 1, 0 FROM paths p JOIN merges m ON m.a = p.a AND m.c = p.c
        ) GROUP BY acct
    """)
    con.execute("""
        CREATE OR REPLACE TEMP TABLE neighbours AS
        SELECT p.acct, avg(g.fan_in) AS nb_fan_in_avg, max(g.fan_in) AS nb_fan_in_max,
               avg(g.fan_out) AS nb_fan_out_avg, max(g.fan_out) AS nb_fan_out_max,
               count(*) FILTER (WHERE p.dirs = 2) AS two_way_parties
        FROM (SELECT acct, cp, count(DISTINCT dir) AS dirs FROM win GROUP BY acct, cp) p
        JOIN degree g ON g.acct = p.cp GROUP BY p.acct
    """)
    query = f"""
        SELECT w.acct, {d} AS day,
               max(is_laundering) FILTER (WHERE day = {d}) AS label,
               {_aggregates('d1', f'day = {d}')},
               {_aggregates('d3', '')},
               count(DISTINCT day) AS active_days,
               any_value(n.nb_fan_in_avg) AS nb_fan_in_avg, any_value(n.nb_fan_in_max) AS nb_fan_in_max,
               any_value(n.nb_fan_out_avg) AS nb_fan_out_avg, any_value(n.nb_fan_out_max) AS nb_fan_out_max,
               any_value(n.two_way_parties) AS two_way_parties,
               coalesce(any_value(l.loops3), 0) AS loops3,
               coalesce(any_value(m.split_from), 0) AS split_from,
               coalesce(any_value(m.split_via), 0) AS split_via,
               coalesce(any_value(m.split_to), 0) AS split_to
        FROM win w
        LEFT JOIN neighbours n ON n.acct = w.acct
        LEFT JOIN loops l ON l.acct = w.acct
        LEFT JOIN merge_roles m ON m.acct = w.acct
        GROUP BY w.acct HAVING count(*) FILTER (WHERE day = {d}) > 0
    """
    query = f"""
        SELECT *, CASE WHEN greatest(d3_in_usd, d3_out_usd) > 0
            THEN least(d3_in_usd, d3_out_usd) / greatest(d3_in_usd, d3_out_usd) ELSE 0 END AS pass_through
        FROM ({query})
    """
    con.execute(f"CREATE TABLE account_day AS {query}" if first else f"INSERT INTO account_day {query}")


def feature_names(frame):
    return [c for c in frame.columns if c not in ("acct", "day", "label")]


def load_frame(con):
    # Ordered so that reruns give identical training data.
    return con.execute("SELECT * FROM account_day ORDER BY day, acct").df()
