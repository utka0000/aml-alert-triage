# Model card: alert ranking model

| | |
|---|---|
| Purpose | Rank accounts by laundering risk each day, so investigators see the riskiest first |
| Not for | Closing accounts, blocking payments or reporting customers without a person's decision |
| Type | LightGBM gradient-boosted trees, 489 trees |
| Data | IBM synthetic transactions, HI-Small: 5,077,237 transactions over 10 days, of which 4,522 are laundering |
| Unit scored | One account on one active day |

## Training and testing

| Days | Use | Account-days |
|---|---|---|
| 1 | History only | Not scored |
| 2–6 | Training | 1,096,624 |
| 7–8 | Deciding when to stop training | 449,978 |
| 9–10 | Testing | 494,438 |

The file continues for eight more days with only 1,108 transactions, 655 of them laundering. They are excluded because they would inflate the results.

## Performance on the test days, 500 reviews a day

| | Rules engine | Model |
|---|---|---|
| Laundering transactions caught, of 954 | 235 (24.6%) | 638 (66.9%) |
| Real alerts among 1,000 reviews | 77 | 560 |
| False alerts among 1,000 reviews | 923 | 440 |

About 0.3% of account-days on the test days involve laundering, so reviewing at random would find about 3 real alerts per 1,000.

## What the model relies on

Payment type matters most, especially the share of ACH payments. Next come the largest payments, total value, number of currencies and how connected the counterparties are. Without payment type, the model catches 60.6% instead of 66.9%.

## Known weaknesses

- **A clue specific to this dataset.** 87% of laundering here uses ACH. Expect a real portfolio to behave differently.
- **Missed cases.** A third of laundering transactions still fall outside the top 500.
- **Uncertainty is understated.** The interval in the README resamples transactions one by one, but schemes link many of them together.
- **Same accounts in training and testing.** Account identity is not an input, but a scheme can run across both periods.
- **No fairness testing.** The data has no customer attributes to test.

## Case-note drafter

Default model: `claude-opus-5-6`, set in `config.py`. It receives the alert's payments and the reasons it was flagged. It never receives the dataset's laundering label, and a test enforces this. It has not yet been evaluated on these cases, so no quality figure is claimed.
