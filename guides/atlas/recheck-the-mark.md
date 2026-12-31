# Does this mark survive the scoring check?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `recheck-the-mark`

**For whom** · A marking team testing a sample before returning results.

Name the scoring rule and identify the work it applies to. Match the rule to the one actually used. Count qualifying decisions under that rule against the predeclared minimum, keeping the original marks intact.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Protocol | Protocol recorded | matches | Protocol required | — |
| Count | Qualifying decisions found | is at least | Decisions required | decisions |

**Where to stop** · The counts concern this sample and protocol. Agreement on a mistaken criterion can still produce a poor assessment.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Two traits

**Can the portfolio receive the studio's combined distinction?**

The studio requires advanced decisions on both originality and explanation under its analytic rubric. The marker records advanced originality and adequate explanation.

| Competing reading | Initially | After the change |
|---|---|---|
| The portfolio qualifies for distinction. | rejected | selected |
| One trait remains below the required level. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Protocol | analytic rubric | analytic rubric | pass (unchanged) |
| Count | 1 | 2 | fail → pass |

**Why these senses matter**

- Protocol · [analytic scoring](../../tables/entries/scoring-rubric.md) — The two traits must be judged separately.
- Count · [rubric aggregation](../../tables/entries/scoring-rubric.md) — Only one of the two decisions reaches advanced.
- Context · [ordinal scale value](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — The named levels describe ordered results.

**Initial reading** · Retain the two marks and withhold the combined distinction.

**Change one input** · A second sheet shows an approved correction of explanation to advanced, with evidence cited.

**Qualifying decisions found** · 1 → 2. All other check inputs stay fixed.

**Revised reading** · Both criteria meet the stated rule. The evidence behind each judgment remains available for review.

Trace `two-traits-initial` (incomplete) → `two-traits-revised` (complete).

## Ten posters

**Did the judges reach eight exact matches in ten independent pairs?**

Ten posters were scored independently on a four-level scale. The summary calls nine pairs matches under a rule allowing adjacent levels. The sheet lists seven identical pairs.

| Competing reading | Initially | After the change |
|---|---|---|
| The judges met the exact-match target. | rejected | rejected |
| The summary used a wider matching rule. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Protocol | adjacent allowed | exact only | fail → pass |
| Count | 7 | 8 | fail (unchanged) |

**Why these senses matter**

- Protocol · [agreement tolerance](../../tables/entries/interrater-agreement.md) — Tolerance determines what the summary counts.
- Count · [exact agreement](../../tables/entries/interrater-agreement.md) — Seven identical pairs fall short of the minimum.
- Context · [assessment](../../tables/entries/assurance-assessment-audit-certification.md) — Each pair comes from two assessments of one poster.

**Initial reading** · The summary uses the wrong tolerance and the exact count is short.

**Change one input** · The analyst issues a summary under exact matching, retaining the seven identical pairs.

**Protocol recorded** · adjacent allowed → exact only. All other check inputs stay fixed.

**Revised reading** · The protocol now matches. Seven out of ten still fails the threshold.

Trace `ten-posters-initial` (incomplete) → `ten-posters-revised` (incomplete).

## Four borders

**Can the panel sign off the borderline review?**

The local protocol requires a review against exemplars and four signed decisions on borderline reports. The panel log shows exemplar review and four signed decisions.

| Competing reading | Initially | After the change |
|---|---|---|
| The sample review meets the procedure. | selected | rejected |
| A borderline decision may still lack confirmation. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Protocol | exemplar review | exemplar review | pass (unchanged) |
| Count | 4 | 4 | pass → fail |

**Why these senses matter**

- Protocol · [reference exemplars](../../tables/entries/score-moderation.md) — The reviewers compared work with the shared standard.
- Count · [moderation record](../../tables/entries/score-moderation.md) — The record reaches the specified number of completed judgments.
- Context · [verification](../../tables/entries/requirement-specification-verification-validation.md) — The check concerns compliance with the panel procedure.

**Initial reading** · Sign off this sample under the stated protocol.

**Change one input** · A duplicate signature page belongs to the same report as the first.

**Qualifying decisions found** · 4 → 3. All other check inputs stay fixed.

**Revised reading** · A fourth distinct report still needs review. The recorded standard remains the right one.

Trace `four-borders-initial` (complete) → `four-borders-revised` (incomplete).

## Map specification

**Can the department attest that both mapping requirements were checked?**

The department needs two documented verification decisions against its current map specification. The observer cites the current version, confirms scale and leaves the legend entry blank.

| Competing reading | Initially | After the change |
|---|---|---|
| The department has enough evidence for the attestation. | rejected | selected |
| One requirement still needs a decision. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Protocol | current map specification | current map specification | pass (unchanged) |
| Count | 1 | 2 | fail → pass |

**Why these senses matter**

- Protocol · [specification](../../tables/entries/requirement-specification-verification-validation.md) — The reference version fixes which features must be checked.
- Count · [attestation](../../tables/entries/assurance-assessment-audit-certification.md) — The attestation is limited to requirements with documented decisions.
- Context · [scoring criterion](../../tables/entries/scoring-rubric.md) — A distinct criterion identifies each feature requiring a judgment.

**Initial reading** · Withhold the attestation until the legend check is documented.

**Change one input** · The independent checklist supplies a dated decision for the legend as well.

**Qualifying decisions found** · 1 → 2. All other check inputs stay fixed.

**Revised reading** · The department can attest that both checks occurred. Whether both features passed is another question.

Trace `map-specification-initial` (incomplete) → `map-specification-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
