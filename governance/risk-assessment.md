# Risk assessment

This is a worked example for a demonstration project. It is written as a bank might write it, against the [MAS Guidelines on Artificial Intelligence Risk Management](https://www.mas.gov.sg/-/media/mas-media-library/regulation/guidelines/bd/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions/guidelines-on-artificial-intelligence-risk-management.pdf) (7 October 2026). It is not legal advice or a statement of compliance.

## Risk rating

The guidelines rate a use case on impact, complexity and reliance (paragraph 4.12).

| Factor | Rating | Why |
|---|---|---|
| Impact | High | A missed case lets crime continue. A wrong one can lead to a customer being reported or losing an account. |
| Complexity | Medium | Boosted trees with a per-alert explanation, plus a language model that only drafts text. |
| Reliance | Medium | A person decides every reviewed case, but the ranking decides which cases a person sees. |

**Before controls: high. After controls: medium.** The remaining risk is mostly in alerts ranked too low to be reviewed.

## Controls

| Expectation | Paragraph | What this project does | What a bank would still need |
|---|---|---|---|
| Data management | 5.4 | Records the source, licence and dropped rows in `reports/metrics.json` | Lineage and quality checks on live customer data |
| Explainability | 5.5–5.6 | Shows the five features that raised each score, in plain English | Testing that investigators understand and use them |
| Fairness | 5.7–5.8 | Uses no customer attributes; the data has none | Outcome testing by nationality, business type and segment |
| Human oversight | 5.9 | A person approves, edits or rejects each note, and every decision is logged | Sampling of approvals to detect rubber-stamping |
| Third-party AI | 5.10–5.11 | Notes can be drafted without any outside AI | Vendor review, data residency and exit plan |
| Evaluation and testing | 5.14–5.15 | Tests on later days than it trained on, compares with a baseline, and checks each note against its evidence | Tests on the bank's own data and typologies |
| Reproducibility | 5.17 | Fixed seed, one command, automated tests | Versioned data and model registry |
| Independent validation | 5.18–5.19 | None | Required before use, because the rating is high |
| Monitoring | 5.23–5.24 | None | Drift checks, and random review of low-ranked accounts |
| Fallback | 5.3 | The rules engine runs on its own | A tested switch-over procedure |

## Main risks

1. **Laundering ranked too low.** Nobody sees what falls outside the daily review limit. A bank should review a random sample from below the line.
2. **A convincing but wrong note.** The checker catches invented transactions, amounts, accounts and dates. It cannot catch a misleading interpretation or a wrong count, so approval must stay with a person.
3. **Automation bias.** Investigators may accept drafts without checking. Clicking a citation shows its payment, and the log records whether the draft was changed.
4. **Synthetic data.** Real laundering is less regular and is only partly labelled. Results here will not carry over unchanged.
