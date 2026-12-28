# Money-laundering alert triage

Banks flag far more suspicious accounts than their investigators can review, and most turn out to be harmless. This project ranks accounts so the riskiest are reviewed first, drafts a case note that cites the payments behind each claim, and leaves the decision to a person.

**[Try the demo](https://utka0000.github.io/aml-alert-triage/)** · [Case study](https://utka0000.github.io/case-studies/aml-alert-triage.html) · [Model card](governance/model-card.md) · [Risk assessment](governance/risk-assessment.md)

## Results

With 500 reviews a day over two unseen days, the model caught **67% of laundering transactions, against 25%** for a rules engine. False alerts fell from 923 to 440 per 1,000 reviews.

![Laundering caught at each review workload](reports/workload.png)

| Reviews per day | Rules engine | Model re-orders rule alerts | Model ranks every account | Model without payment type |
|---|---|---|---|---|
| 100 | 14.8% (16.5%) | 37.3% (58.5%) | 39.1% (99.0%) | 37.7% (93.5%) |
| 250 | 17.4% (9.2%) | 41.1% (29.6%) | 58.6% (81.8%) | 52.3% (65.6%) |
| **500** | **24.6% (7.7%)** | **45.2% (18.6%)** | **66.9% (56.0%)** | **60.6% (42.3%)** |
| 1,000 | 35.0% (7.1%) | 51.2% (12.2%) | 72.5% (33.2%) | 67.8% (26.7%) |
| 2,000 | 37.4% (4.0%) | 52.1% (6.5%) | 80.8% (19.6%) | 75.1% (16.4%) |

Each cell is the share of laundering transactions caught, with the share of reviewed alerts that were real in brackets. At 500 reviews a day the gap between model and rules is 42 percentage points (95% bootstrap interval 39 to 46).

**These figures come from synthetic data and will not carry over unchanged to a real bank.** In this dataset 87% of laundering transactions are ACH payments, a stronger clue than real criminals would leave. The last column shows the model with payment type removed: it still catches 61%.

## How it works

1. **Load.** Read IBM's transactions, convert amounts to US dollars using the file's own currency exchanges, and drop the thin tail at the end of the file, where most transactions are laundering and any model would look good.
2. **Describe.** Summarise each account on each active day: amounts, counterparties, currencies and payment types, plus network shapes such as money returning in a loop or splitting and merging through middlemen. Only that day and the two before it are used.
3. **Compare.** Score six typical monitoring rules, worked in order of their past hit rate, against a LightGBM model. The model trains on days 2 to 6, uses days 7 and 8 to decide when to stop, and is tested on days 9 and 10.
4. **Draft.** Write a case note from the alert's payments, using Claude or a fixed template.
5. **Check.** Test every statement: the cited payments must exist, and amounts, accounts and dates must match them. Failures are shown to the investigator.
6. **Decide.** The investigator approves, edits or rejects the note in the demo, and can download the decision log.

**The notes in the published demo come from the fixed template, not from AI.** The Claude drafter is built and covered by a test with a simulated reply, but it has not yet been run on these cases.

## Run it

Needs Python 3.11 or later. The full run took about 3 minutes on 4 cores with 16 GB of memory.

```bash
pip install -e ".[notes,dev]"
pytest

# Quick try with generated practice data. It writes to a separate folder.
python -m aml_triage sample
python -m aml_triage run --data data/practice.csv --practice --out work/practice

# Full run
python -m aml_triage run --data data/HI-Small_Trans.csv
python -m aml_triage notes --n 20
```

Open `docs/index.html` in a browser to see the queue.

To draft the notes with Claude, sign in first. This sends the synthetic payments to Anthropic's API and is billed to your account.

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
python -m aml_triage notes --n 20 --drafter claude
```

### Get the data

Download `HI-Small_Trans.csv` (about 475 MB) from [IBM Transactions for Anti Money Laundering](https://www.kaggle.com/datasets/ealtman2019/ibm-transactions-for-anti-money-laundering-aml) on Kaggle and put it in `data/`. It is not stored in this repository.

## What is where

| Path | Contents |
|---|---|
| `src/aml_triage/` | The pipeline |
| `docs/` | The demo page and its 20 cases |
| `reports/` | Measured results |
| `governance/` | Model card and risk assessment |
| `tests/` | Automated tests |

## Limits

- The test covers two days of one synthetic dataset.
- The rules engine is my own version of common rules, not any bank's system. A better-tuned one would narrow the gap.
- The dataset's authors report an [F1 score of about 63%](https://arxiv.org/pdf/2306.16424) with boosted trees and graph features. They score single transactions; this project scores accounts by day, so the two figures are not comparable.
- The note checker does not test counts, wording or interpretation.

## Licence and credit

Code: MIT. Data: Altman et al., [Realistic Synthetic Financial Transactions for Anti-Money Laundering Models](https://arxiv.org/abs/2306.16424), released under [CDLA-Sharing-1.0](https://cdla.dev/sharing-1-0/). The payments in `docs/cases.js` are taken from that dataset and remain under the same licence.
