# Who does the work, pays for it or receives the benefit?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `assign-the-shared-work`

**For whom** · A cooperative checking a plan for a shared facility.

Name the specific job or benefit and identify the rule assigning responsibility, cost or the condition for going ahead. Compare that rule with the actual commitments in the plan.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Rule applied in the plan | matches | Rule the comparison requires | — |
| Commitments | Commitments or measurements supplied | covers every item in | Items needed to apply the rule | — |

**Where to stop** · A record can comply with a local convention without proving that the arrangement is fair or stable. Keep contributions, entitlements and use distinct.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the roster identify who actually covers the evening tasks?](#shift-coverage)

## Sign review

**Does the task row provide for the required accessibility consultation?**

The installation row names the facilities crew and one accountable manager. The guide requires accessibility reviewers to comment before the sign order. The row schedules a notice only after installation.

| Competing reading | Initially | After the change |
|---|---|---|
| The row satisfies the consultation procedure. | rejected | selected |
| The plan merely informs the reviewers. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | after-the-fact notice | preorder consultation | fail → pass |
| Commitments | crew assigned, manager named | crew assigned, manager named | pass (unchanged) |

**Why these senses matter**

- Basis · [consultation party](../../tables/entries/responsibility-matrix.md) — Consultation requires an opportunity to affect the specification.
- Commitments · [responsible actor](../../tables/entries/responsibility-matrix.md) — Execution and accountability are already allocated.
- Context · [authority](../../tables/entries/organization-role-authority.md) — Formal authority to order the sign remains with the manager.

**Initial reading** · A clear owner does not supply the missing review step.

**Change one input** · The manager schedules the draft review with time to change the order.

**Rule applied in the plan** · after-the-fact notice → preorder consultation. All other check inputs stay fixed.

**Revised reading** · The row now gives reviewers input while preserving the stated execution roles.

Trace `sign-review-initial` (incomplete) → `sign-review-revised` (complete).

## Setup pool

**Can this allocation support a setup-based product cost?**

The plan specifies a setup pool of 1,200 and records twelve setups, five for product J. The accountant allocates the pool by pieces produced.

| Competing reading | Initially | After the change |
|---|---|---|
| The assignment follows the specified activity method. | rejected | selected |
| The calculation uses a different driver. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | pieces | setups | fail → pass |
| Commitments | pool recorded, total setups, product setups | pool recorded, total setups, product setups | pass (unchanged) |

**Why these senses matter**

- Basis · [allocation driver](../../tables/entries/overhead-driver.md) — The selected driver is the number of setups, independent of the number of pieces per setup.
- Commitments · [driver volume](../../tables/entries/overhead-driver.md) — The available activity data support a rate and the product’s share.
- Context · [explicit cost](../../tables/entries/cost-price-value-return.md) — An explicit expenditure can remain unchanged under alternative allocations.

**Initial reading** · The activity data exist but did not determine the charge.

**Change one input** · The accountant allocates by the twelve setups and assigns five hundred to product J.

**Rule applied in the plan** · pieces → setups. All other check inputs stay fixed.

**Revised reading** · The rate of one hundred per setup now implements the chosen rule.

Trace `setup-pool-initial` (incomplete) → `setup-pool-revised` (complete).

## Clock pledge

**Does this clock campaign meet its all-or-nothing rule?**

The plan charges valid pledges only if they reach 1,000 by Friday. Valid pledges of 950 and 50 arrive in time. One payment-screen message says all pledges will be charged even on failure.

| Competing reading | Initially | After the change |
|---|---|---|
| The recorded commitments and payment terms implement the campaign rule. | rejected | selected |
| The screen conflicts with the assurance offered. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | charge regardless | charge only on success | fail → pass |
| Commitments | first 950, last 50, by Friday | first 950, last 50, by Friday | pass (unchanged) |

**Why these senses matter**

- Basis · [assurance rule](../../tables/entries/provision-threshold.md) — The treatment below the threshold is part of the agreement even when the present total qualifies.
- Commitments · [provision point](../../tables/entries/provision-threshold.md) — The stated funds together meet the provision point on time.
- Context · [free rider problem](../../tables/entries/public-good.md) — People can still read the clock without pledging after it is built.

**Initial reading** · The total qualifies, but the announced failure terms conflict with the plan.

**Change one input** · The corrected payment terms release the pledges without charge on a failed campaign.

**Rule applied in the plan** · charge regardless → charge only on success. All other check inputs stay fixed.

**Revised reading** · The terms now match the rule and the commitments clear the threshold.

Trace `clock-pledge-initial` (incomplete) → `clock-pledge-revised` (complete).

## Shift coverage

**Does the roster identify who actually covers the evening tasks?**

The club permits delegation of closing work. The supervisor names a delegate in writing. The roster includes locking the doors but omits the separate ledger check.

| Competing reading | Initially | After the change |
|---|---|---|
| The written plan covers all required evening tasks. | rejected | selected |
| One task remains without an assigned performer. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | written delegation | written delegation | pass (unchanged) |
| Commitments | doors | doors, ledger | fail → pass |

**Why these senses matter**

- Basis · [delegation](../../tables/entries/organization-role-authority.md) — The supervisor uses the club’s stated delegation channel.
- Commitments · [task inventory](../../tables/entries/job-analysis.md) — The task inventory includes both jobs and each needs a performer.
- Context · [responsible actor](../../tables/entries/responsibility-matrix.md) — Being answerable for the shift does not identify who executes every step.

**Initial reading** · A delegate exists but the roster leaves the ledger unchecked.

**Change one input** · The corrected roster assigns both tasks to the named delegate.

**Commitments or measurements supplied** · doors → doors, ledger. All other check inputs stay fixed.

**Revised reading** · The local coverage test now passes. The supervisor’s continuing accountability is a separate matter.

Trace `shift-coverage-initial` (incomplete) → `shift-coverage-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
