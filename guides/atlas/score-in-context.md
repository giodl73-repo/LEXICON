# Which interpretation of the score survives a change of reference?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `score-in-context`

**For whom** · A teacher explaining a score report to a family.

Copy the proposed interpretation. Identify the basis of comparison and any rule needed to translate a result. Test the reported basis and the supporting information separately before interpreting a number.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Reference | Reported basis | matches | Basis required by the claim | — |
| Support | Information supplied | includes | Evidence needed for this interpretation | — |

**Where to stop** · No conversion or cut follows from the number alone. These checks describe the local report and leave uncertainty about individual performance visible.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## New class

**Does the placement report establish the map skill standard?**

The program requires a comparison with a performance standard and a skill profile. The table compares the learner with classmates and attaches a complete skill profile.

| Competing reading | Initially | After the change |
|---|---|---|
| This is a criterion-based placement decision. | rejected | selected |
| The table gives standing among classmates. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | classmates | map standard | fail → pass |
| Support | skill profile | skill profile | pass (unchanged) |

**Why these senses matter**

- Reference · [criterion domain](../../tables/entries/norm-criterion-interpretation.md) — The reference for placement should be a capability.
- Support · [achievement description](../../tables/entries/norm-criterion-interpretation.md) — The attachment supplies evidence about individual skills.
- Context · [relational rank](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — A rank can be read from the comparison with classmates.

**Initial reading** · Keep the profile but describe the displayed placement as relative.

**Change one input** · A corrected decision table compares the profile directly with the program standard.

**Reported basis** · classmates → map standard. All other check inputs stay fixed.

**Revised reading** · A criterion interpretation of placement is supported. Read the comparison result to determine whether the learner met it.

Trace `new-class-initial` (incomplete) → `new-class-revised` (complete).

## Blue form

**May the analyst report this blue form result on the amber scale?**

A study supports a named pair of forms with a common design. The exercise requires the blue-to-amber table. The file identifies the right pair and supplies the forward table.

| Competing reading | Initially | After the change |
|---|---|---|
| The conversion is documented for this direction. | selected | rejected |
| The supplied table may work in the reverse direction only. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | blue and amber | blue and amber | pass (unchanged) |
| Support | blue to amber | blue to amber | pass → fail |

**Why these senses matter**

- Reference · [alternate forms](../../tables/entries/score-equating.md) — The study must concern these two forms.
- Support · [score conversion](../../tables/entries/score-equating.md) — The source score is on blue and the destination is amber.
- Context · [specification](../../tables/entries/requirement-specification-verification-validation.md) — The study identifies the specifications of the forms covered.

**Initial reading** · Use the listed conversion within its documented range.

**Change one input** · The appendix headings reveal that only the reverse table was supplied.

**Information supplied** · blue to amber → amber to blue. All other check inputs stay fixed.

**Revised reading** · The pair still matches. Seek the authorized forward conversion before reporting the result.

Trace `blue-form-initial` (complete) → `blue-form-revised` (incomplete).

## Exact forty

**Does the learner's converted 40 qualify for the workshop?**

The reported score is 40 on the converted scale. The printed rule says the cut is 40. The edge of the scan containing the equality instruction is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| A score of 40 qualifies. | unresolved | selected |
| The rule might require a score above 40. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | converted scale | converted scale | pass (unchanged) |
| Support | **unknown** | equality qualifies | unresolved → pass |

**Why these senses matter**

- Reference · [cut location](../../tables/entries/cut-score.md) — The result and cut share a scale.
- Support · [equality at cut](../../tables/entries/cut-score.md) — A boundary score needs the equality rule.
- Context · [ordinal scale value](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — The decision assigns a category on either side of a cut.

**Initial reading** · Leave this boundary case open pending the complete rule.

**Change one input** · The signed manual includes 40 in the upper category.

**Information supplied** · **unknown** → equality qualifies. All other check inputs stay fixed.

**Revised reading** · Place the learner in the eligible category under this rule. Precision near the cut is a separate issue.

Trace `exact-forty-initial` (incomplete) → `exact-forty-revised` (complete).

## Four equals

**Can the report place the learner at 70 under the half-tie convention?**

In the district group of twenty, twelve are below and four tied. The printed calculation counts only lower scores. The district report requires half the ties.

| Competing reading | Initially | After the change |
|---|---|---|
| The calculation supports 70 under the district rule. | rejected | selected |
| The printed method supports 60. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | district group | district group | pass (unchanged) |
| Support | strictly lower | half of ties | fail → pass |

**Why these senses matter**

- Reference · [reference distribution](../../tables/entries/percentile-rank.md) — The report specifies the twenty reference scores.
- Support · [tie treatment](../../tables/entries/percentile-rank.md) — The treatment of four equal scores changes the numerator by two.
- Context · [distribution](../../tables/entries/distribution-shape-skewness-tail-outlier-extreme-value.md) — The scores in the group supply this relative comparison.

**Initial reading** · The printed method gives twelve out of twenty, or 60.

**Change one input** · The amended method adds two of the four ties to the lower count.

**Information supplied** · strictly lower → half of ties. All other check inputs stay fixed.

**Revised reading** · Fourteen out of twenty gives 70 under the specified convention. The raw test score has not changed.

Trace `four-equals-initial` (incomplete) → `four-equals-revised` (complete).

## Tail of the class

**Does first place establish an unusually large lead?**

A contest defines a large lead as a gap of ten or more points over second place in the final. The final ranking confirms first place and the score sheet reports a gap of two.

| Competing reading | Initially | After the change |
|---|---|---|
| The winner has a large lead under the contest rule. | rejected | selected |
| The lead is small despite first place. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | first in final | first in final | pass (unchanged) |
| Support | two point gap | gap at least ten | fail → pass |

**Why these senses matter**

- Reference · [relational rank](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — The order identifies the pair to compare.
- Support · [extreme value](../../tables/entries/distribution-shape-skewness-tail-outlier-extreme-value.md) — The maximum needs its neighboring value to establish separation.
- Context · [percentile interpretation](../../tables/entries/percentile-rank.md) — Position and distance convey different information about a result.

**Initial reading** · Report first place with a two-point lead.

**Change one input** · A corrected total raises the winning margin to eleven without changing the order.

**Information supplied** · two point gap → gap at least ten. All other check inputs stay fixed.

**Revised reading** · The large-lead criterion now holds. Nothing in this comparison measures the rest of the distribution.

Trace `tail-of-the-class-initial` (incomplete) → `tail-of-the-class-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
