# What would change the panel's conclusion?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `challenge-a-panel-inference`

**For whom** · A reviewer testing a claim that an early judgment, funding decision or favorable report settles an evaluation.

State the proposed conclusion and a plausible rival. Identify a comparison that could distinguish them and inspect whether both received a fair evidential test. Separate observations of a decision from explanations of why it happened.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Contrast | Evidence available on the two readings | covers every item in | Evidence required to distinguish the readings | — |
| Test | Comparison actually made | matches | Comparison needed for the conclusion | — |

**Where to stop** · A comparison can favor one reading without establishing anyone's motive. The examples use local evidence standards and support no general verdict on an institution.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## First number

**Can the research panel compare sensitivity to arbitrary starting values?**

Two randomly allocated groups see high and low arbitrary starting values and make independent estimates. One group initially appears to have received a fuller briefing. The comparison requires identical substantive information.

| Competing reading | Initially | After the change |
|---|---|---|
| The two groups provide the intended cue comparison. | rejected | selected |
| A difference in information could explain different estimates. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | high cue, low cue | high cue, low cue | pass (unchanged) |
| Test | different briefings | same briefing | fail → pass |

**Why these senses matter**

- Contrast · [anchoring contrast](../../tables/entries/judgment-anchoring.md) — Two starting conditions make the proposed contrast observable.
- Test · [anchor relevance](../../tables/entries/judgment-anchoring.md) — An informative difference could explain the contrast independently of the cue.
- Context · [comparison condition](../../tables/entries/experimental-comparison.md) — The comparison condition should isolate the changed starting number.

**Initial reading** · The two cue levels are represented, but the briefing difference prevents the intended interpretation.

**Change one input** · The archive confirms that the extra page was blank. Both groups received the same substantive briefing.

**Comparison actually made** · different briefings → same briefing. All other check inputs stay fixed.

**Revised reading** · The design now supports comparing estimates across cues. The estimates and their uncertainty determine whether any effect is evident.

Trace `first-number-initial` (incomplete) → `first-number-revised` (complete).

## Review file

**Can the review examine whether the panel applied a symmetrical evidence rule?**

The protocol lists a single appraisal threshold. The first file contains decisions on favorable reports only. The reviewer also needs the decisions on comparable contrary reports.

| Competing reading | Initially | After the change |
|---|---|---|
| The file supports a two-sided appraisal audit. | rejected | selected |
| The missing decisions leave the other side unobserved. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | favorable | favorable, contrary | fail → pass |
| Test | common threshold | common threshold | pass (unchanged) |

**Why these senses matter**

- Contrast · [selective search](../../tables/entries/confirmation-bias.md) — The audit needs the record of how each side entered the review.
- Test · [asymmetric appraisal](../../tables/entries/confirmation-bias.md) — One declared threshold permits a check for asymmetric application.
- Context · [rebutting defeater](../../tables/entries/counterexamples-defeaters.md) — A serious contrary finding can bear directly against the preferred conclusion.

**Initial reading** · A common written rule is present, but actual decisions are available on only one side.

**Change one input** · The records office supplies the contrary-report decisions and reasons for the same review period.

**Evidence available on the two readings** · favorable → favorable, contrary. All other check inputs stay fixed.

**Revised reading** · The panel's application can now be compared across the two sets. The audit result remains to be established.

Trace `review-file-initial` (incomplete) → `review-file-revised` (complete).

## Grant tracker

**Does the grant tracker establish which of two offices paid more during the year?**

Both offices report annual totals with the same period and grant scope. The headings identify cash paid. The second office shows the larger figure.

| Competing reading | Initially | After the change |
|---|---|---|
| The tracker supports a comparison of outlays. | selected | rejected |
| The larger figure might reflect commitments alone. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | first office, second office | first office, second office | pass (unchanged) |
| Test | cash payments | cash payments | pass → fail |

**Why these senses matter**

- Contrast · [cash outlay](../../tables/entries/public-budget-stages.md) — Each office needs a reported amount for the same period.
- Test · [budget obligation](../../tables/entries/public-budget-stages.md) — The distinction between obligation and payment determines what the larger amount means.
- Context · [resource commitment](../../tables/entries/operational-resource-capacity-demand.md) — A commitment can precede actual use or transfer of funds.

**Initial reading** · On the reported basis, the second office paid more during the period.

**Change one input** · The second office's data dictionary identifies the field as commitments, including sums still unpaid.

**Comparison actually made** · cash payments → recorded obligations. All other check inputs stay fixed.

**Revised reading** · The offices report different stages. Recover actual payment dates and amounts before comparing outlays.

Trace `grant-tracker-initial` (complete) → `grant-tracker-revised` (incomplete).

## Reading grant

**Can the comparison identify which program produced more independent readers per staff hour?**

Both programs supply counts of independent readers assessed under a shared rule. Their summary compares total sessions. Staff hours are missing for the second program.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison establishes the requested outcome efficiency. | rejected | rejected |
| The numerator and resource basis both need review. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | outcomes, first hours | outcomes, first hours, second hours | fail → pass |
| Test | sessions | independent readers | fail (unchanged) |

**Why these senses matter**

- Contrast · [resource comparison](../../tables/entries/program-effectiveness-efficiency.md) — Hours for both programs are essential to the rate.
- Test · [program effectiveness](../../tables/entries/program-effectiveness-efficiency.md) — The objective concerns readers reaching a criterion, distinct from attendance.
- Context · [target](../../tables/entries/evaluation-measure-scale-criterion.md) — The target defines which achievement counts.

**Initial reading** · Neither the activity comparison nor the partial staffing file establishes reader outcomes per hour.

**Change one input** · The second program provides its staff-hour ledger. The published comparison still uses sessions.

**Evidence available on the two readings** · outcomes, first hours → outcomes, first hours, second hours. All other check inputs stay fixed.

**Revised reading** · The records now allow a fresh calculation using independent readers. The session comparison itself still answers another question.

Trace `reading-grant-initial` (incomplete) → `reading-grant-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
