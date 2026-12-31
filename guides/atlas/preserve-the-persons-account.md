# Whose answer does the record preserve?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `preserve-the-persons-account`

**For whom** · A service reviewer reading a score, an account of a visit or a request for support.

Identify the person or instrument that supplied the statement. Reconstruct the question and its reference period. Check whether the interpretation follows from the answer and whether a later retelling changed its meaning.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Source | Voice or point of reference recorded | matches | Voice or point of reference the claim requires | — |
| Meaning | Information explicitly established | includes | Information required for this interpretation | — |

**Where to stop** · A score or affiliation cannot stand in for a person's wishes. The checks establish what can be attributed to a recorded account.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Helper form

**Can this activity score enter the self-report series?**

The form records daily activity on the correct item. The helper entered the answer. The first note states that the helper selected the score from personal observation.

| Competing reading | Initially | After the change |
|---|---|---|
| The form supports a self-reported activity score. | rejected | selected |
| The recorded answer reflects a proxy judgment. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Source | helper | respondent | fail → pass |
| Meaning | daily activity | daily activity | pass (unchanged) |

**Why these senses matter**

- Source · [outcome respondent](../../tables/entries/patient-reported-outcome.md) — A direct report depends on who selected the substantive answer.
- Meaning · [reported health domain](../../tables/entries/patient-reported-outcome.md) — The item addresses the intended outcome domain.
- Context · [clinical outcome](../../tables/entries/clinical-outcome-response-recovery-remission-quality-of-life.md) — The outcome can stay fixed while the reporting source changes.

**Initial reading** · Keep the score in the proxy series on the available note.

**Change one input** · A signed correction confirms that the respondent chose the box and the helper only recorded the choice.

**Voice or point of reference recorded** · helper → respondent. All other check inputs stay fixed.

**Revised reading** · The assisted response can enter the self-report series with its recording method preserved.

Trace `helper-form-initial` (incomplete) → `helper-form-revised` (complete).

## Directions item

**Can the office report the share who always received directions this month?**

The file contains responses from this month's visitors. The only tabulated field is an overall service rating. The office needs the frequency item on directions.

| Competing reading | Initially | After the change |
|---|---|---|
| The rating table supplies the requested experience percentage. | rejected | selected |
| A different item is needed to report frequency. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Source | this month | this month | pass (unchanged) |
| Meaning | overall rating | directions frequency | fail → pass |

**Why these senses matter**

- Source · [survey recall period](../../tables/entries/patient-experience-report.md) — The recall period must coincide with the visits in scope.
- Meaning · [experience item](../../tables/entries/patient-experience-report.md) — An overall assessment does not establish how often directions were given.
- Context · [score](../../tables/entries/evaluation-measure-scale-criterion.md) — A summary score inherits the question it summarizes.

**Initial reading** · The time frame fits. The rating does not measure the requested event.

**Change one input** · An item table supplies all applicable answers to the directions question, including the count choosing always.

**Information explicitly established** · overall rating → overall rating, directions frequency. All other check inputs stay fixed.

**Revised reading** · Calculate the requested share from those item responses and keep the global rating separate.

Trace `directions-item-initial` (incomplete) → `directions-item-revised` (complete).

## Same four

**Do two scores of four support a comparison under the same personal benchmark?**

One respondent gives four on the same mobility item twice. Both interview summaries initially say that walking to the station anchored the rating. The review requires the same task and unchanged wording.

| Competing reading | Initially | After the change |
|---|---|---|
| The personal benchmark appears comparable. | selected | rejected |
| The respondent may have changed the reference task. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Source | station walk | station walk | pass → fail |
| Meaning | unchanged wording | unchanged wording | pass (unchanged) |

**Why these senses matter**

- Source · [internal reference standard](../../tables/entries/response-shift.md) — The reference task is the anchor for interpreting four.
- Meaning · [longitudinal interpretation](../../tables/entries/response-shift.md) — The form itself should not supply a competing wording change.
- Context · [evaluation scale](../../tables/entries/evaluation-measure-scale-criterion.md) — An identical response category can be applied under different standards.

**Initial reading** · The first account supports comparison under a shared benchmark, with no claim about objective ability.

**Change one input** · The second interview transcript identifies walking across the garden as the new benchmark.

**Voice or point of reference recorded** · station walk → garden walk. All other check inputs stay fixed.

**Revised reading** · The numerical tie is no longer enough for the proposed interpretation. The transcript supports a changed personal standard.

Trace `same-four-initial` (complete) → `same-four-revised` (incomplete).

## Quiet visit

**Does the record document a personal request for a particular observance?**

A relative lists the person's religious affiliation. The note also mentions a wish for a quiet conversation without identifying its source. The report concerns an observance personally requested.

| Competing reading | Initially | After the change |
|---|---|---|
| The record documents that request. | rejected | rejected |
| A family description and a conversation request fall short of it. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Source | relative | individual | fail → pass |
| Meaning | affiliation, conversation | observance request | fail (unchanged) |

**Why these senses matter**

- Source · [community contact preference](../../tables/entries/spiritual-care-request.md) — The question concerns the individual's own present preference.
- Meaning · [religious observance request](../../tables/entries/spiritual-care-request.md) — The record must name the particular kind of support at issue.
- Context · [consent](../../tables/entries/consent-assent-refusal-withdrawal-revocation.md) — Permission and its scope must be grounded in the person's expressed choice.

**Initial reading** · The record supplies neither the required voice nor an explicit request for the observance.

**Change one input** · A dated note in the individual's own words confirms the wish for a quiet conversation and states no other preference.

**Voice or point of reference recorded** · relative → individual. All other check inputs stay fixed.

**Revised reading** · The personal request for conversation is now clear. A specific observance remains outside the documented request.

Trace `quiet-visit-initial` (incomplete) → `quiet-visit-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
