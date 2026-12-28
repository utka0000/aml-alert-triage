"""Generate a small practice file in the same layout as IBM's data.

It exists so the tests and a first run work without a download. Results on it
say nothing about real performance: the laundering here is planted and easy.
"""

from datetime import datetime, timedelta

import numpy as np
import pandas as pd

HEADER = ["Timestamp", "From Bank", "Account", "To Bank", "Account", "Amount Received",
          "Receiving Currency", "Amount Paid", "Payment Currency", "Payment Format", "Is Laundering"]
RATES = {"US Dollar": 1.0, "Euro": 1.17, "Yen": 0.0095}
START = datetime(2022, 9, 1)


def generate(path, accounts=2500, per_day=6000, days=10, schemes=60, seed=1):
    rng = np.random.default_rng(seed)
    ids = [f"8{i:08X}" for i in range(accounts)]
    banks = [f"{b:03d}" for b in rng.integers(1, 40, accounts)]
    popularity = rng.pareto(1.5, accounts) + 0.1
    popularity /= popularity.sum()
    formats = ["Cheque", "Credit Card", "ACH", "Cash", "Wire", "Bitcoin"]
    rows = []

    def add(minute, s, t, usd, fmt, bad, pay="US Dollar", recv=None):
        recv = recv or pay
        rows.append((minute, banks[s], ids[s], banks[t], ids[t], round(usd / RATES[recv], 2), recv,
                     round(usd / RATES[pay], 2), pay, fmt, bad))

    for d in range(days):
        n = int(per_day * (0.4 if (START + timedelta(days=d)).weekday() >= 5 else 1))
        src = rng.choice(accounts, n, p=popularity)
        dst = rng.choice(accounts, n, p=popularity)
        for s, t in zip(src, dst):
            fmt = "Reinvestment" if s == t else rng.choice(formats, p=[.4, .28, .13, .1, .06, .03])
            pay = rng.choice(list(RATES), p=[.7, .2, .1])
            recv = rng.choice(list(RATES)) if s != t and rng.random() < 0.03 else pay
            add(d * 1440 + int(rng.integers(1440)), s, t, float(rng.lognormal(6.5, 1.8)) + 1,
                fmt, 0, pay, recv)

    for k in range(schemes):
        start = int(rng.integers(0, (days - 1) * 1440))
        who = rng.choice(accounts, 8, replace=False)
        amount = float(rng.uniform(8000, 40000))
        kind = k % 3
        if kind == 0:    # loop
            links = [(who[i], who[(i + 1) % 4]) for i in range(4)]
        elif kind == 1:  # split and merge
            links = [(who[0], m) for m in who[1:6]] + [(m, who[6]) for m in who[1:6]]
        else:            # collection account
            links = [(m, who[0]) for m in who[1:]]
        for i, (s, t) in enumerate(links):
            add(start + i * int(rng.integers(20, 240)), s, t, amount * rng.uniform(.9, 1.1), "ACH", 1)
    # Mimic the tail in IBM's file: a few late transactions, all laundering.
    for i in range(15):
        add((days + 2) * 1440 + i, i, i + 20, 9000.0, "ACH", 1)

    rows.sort(key=lambda r: r[0])
    out = [((START + timedelta(minutes=int(r[0]))).strftime("%Y/%m/%d %H:%M"), *r[1:]) for r in rows]
    pd.DataFrame(out, columns=HEADER).to_csv(path, index=False)
    return len(out)
