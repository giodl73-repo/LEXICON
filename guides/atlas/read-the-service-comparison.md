# Did the service change or did the measurement change?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-service-comparison`

**For whom** · A quality team reviewing a comparison of care services without making a clinical recommendation.

Fix the service comparison and the observation period. Check how records entered each group, how time was preserved and what changed in the collection procedure. Look for a break that could create an apparent difference.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Design | Features of the comparison documented | covers every item in | Features required by the design | — |
| Breaks | Changes across the two records | shares nothing with | Changes that defeat direct comparison | — |

**Where to stop** · Passing these checks supports a descriptive comparison. It cannot by itself attribute an improvement to a program or predict an individual outcome.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Do the two referral feedback reports use the same contact frame?](#referral-audit)

## Clinic window

**Can these two clinic counts be compared under the same assignment rule?**

Both reports use contacts during the same year and the same service list. The first assigns people by visit count and the second by allowed charges.

| Competing reading | Initially | After the change |
|---|---|---|
| The assignment basis matches. | rejected | selected |
| The reports use different ranking measures. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Design | same year, same services | same year, same services | pass (unchanged) |
| Breaks | weight change | weight change | fail → pass |

**Why these senses matter**

- Design · [attribution window](../../tables/entries/provider-attribution.md) — The time window and contact eligibility have been reconciled.
- Breaks · [attribution weight](../../tables/entries/provider-attribution.md) — A visit leader need not lead by charges.
- Context · [measure denominator](../../tables/entries/quality-measure-denominator.md) — Provider assignment can alter the denominator even when the underlying encounters are identical.

**Initial reading** · The ranking rule changes between the reports.

**Change one input** · The analysts rerun both counts by visit plurality with the same tie procedure.

**Changes across the two records** · weight change → none found. All other check inputs stay fixed.

**Revised reading** · The assignment basis now matches. The counts still describe a convention for reporting.

Trace `clinic-window-initial` (incomplete) → `clinic-window-revised` (complete).

## Callback weeks

**Does the six-week run use a comparable callback clock?**

All six weekly values are below the fixed median. The team’s rule requires six successive weeks. From week three the timer starts when a file is opened instead of when the request arrives.

| Competing reading | Initially | After the change |
|---|---|---|
| The run meets the local rule on a stable measure. | rejected | selected |
| The new start event breaks the comparison. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Design | six below, ordered weeks, fixed median | six below, ordered weeks, fixed median | pass (unchanged) |
| Breaks | new clock origin | new clock origin | fail → pass |

**Why these senses matter**

- Design · [shift rule](../../tables/entries/service-run-chart.md) — The sequence has the stated shape for a shift under this rule.
- Breaks · [recording break](../../tables/entries/service-run-chart.md) — A shorter measured delay can result from omitting the wait before the file was opened.
- Context · [wait origin](../../tables/entries/care-waiting-time.md) — The event that starts a wait matters independently of the reporting period.

**Initial reading** · The display has the right shape but the measured interval changed.

**Change one input** · All six weeks are recomputed from request arrival and remain below the fixed line.

**Changes across the two records** · new clock origin → none found. All other check inputs stay fixed.

**Revised reading** · The stable series meets the stated shift rule. Investigate causes separately.

Trace `callback-weeks-initial` (incomplete) → `callback-weeks-revised` (complete).

## Phone score

**Do the two years use a matched survey procedure?**

The questionnaire, scoring rule and reporting period match. The first year used mail. The second used telephone interviews without a mode comparison.

| Competing reading | Initially | After the change |
|---|---|---|
| The selected percentages support a like-mode comparison. | rejected | selected |
| The administration changed without a bridge. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Design | same questions, same scoring, same period | same questions, same scoring, same period | pass (unchanged) |
| Breaks | mail to phone | mail to phone | fail → pass |

**Why these senses matter**

- Design · [question equivalence](../../tables/entries/survey-mode-effect.md) — The response categories and aggregation are directly comparable.
- Breaks · [administration mode](../../tables/entries/survey-mode-effect.md) — The test requires like-mode percentages. An adjusted cross-mode comparison would be a separate analysis.
- Context · [top category rule](../../tables/entries/patient-experience-report.md) — A fixed top-category rule does not hold the response channel fixed.

**Initial reading** · The score formula is stable but the collection mode changed.

**Change one input** · The analysts identify an independently retained mail-only comparison group for the second year using the original protocol.

**Changes across the two records** · mail to phone → none found. All other check inputs stay fixed.

**Revised reading** · The mail comparison now meets the channel requirement. Inspect respondent differences before drawing a substantive conclusion.

Trace `phone-score-initial` (incomplete) → `phone-score-revised` (complete).

## Referral audit

**Do the two referral feedback reports use the same contact frame?**

Both offices ask the same handoff questions after the same eligible referrals. One office follows up only referrals that were accepted, and the other contacts every eligible sender.

| Competing reading | Initially | After the change |
|---|---|---|
| The records meet the common sampling rule. | rejected | selected |
| The feedback pool changed with referral outcome. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Design | same handoff questions, same eligible referrals | same handoff questions, same eligible referrals | pass (unchanged) |
| Breaks | accepted only | accepted only | fail → pass |

**Why these senses matter**

- Design · [handoff communication](../../tables/entries/care-handoff.md) — The question concerns communication for the same transfer population.
- Breaks · [frame omission](../../tables/entries/frame-coverage.md) — Omitting senders with rejected referrals changes the coverage of the contact frame.
- Context · [mode contrast](../../tables/entries/survey-mode-effect.md) — A stable question cannot isolate a communication difference when who gets asked also changes.

**Initial reading** · The selection procedure differs even with the same questionnaire.

**Change one input** · Both reports are rebuilt from a complete contact log covering every eligible sender, using the same follow-up rule.

**Changes across the two records** · accepted only → none found. All other check inputs stay fixed.

**Revised reading** · The contact rule now matches. Unequal response rates could still affect the answers.

Trace `referral-audit-initial` (incomplete) → `referral-audit-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
