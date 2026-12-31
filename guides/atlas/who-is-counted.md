# Who enters the denominator?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `who-is-counted`

**For whom** · Anyone carrying an observed rate over to a wider population.

Define the event and its counting unit. List every route by which a unit enters or escapes observation, then align the outcome and exposure windows. Divide only with a positive, matching base. Ask separately whether a description can answer the question posed.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Reach | Groups with follow-up or exposure data | covers every item in | Groups named in the claim | — |
| Window | Outcome window | matches | Denominator window | — |
| Base | Denominator for the reported rate | is at least | Smallest usable count | counted units |
| Question | Requested conclusion | matches | Permitted conclusion | — |

**Where to stop** · These checks only license a direct description. A transported estimate needs a justified adjustment, a causal effect needs a comparison, and a fairness judgment needs a criterion.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Road safety

**Can two recorded crashes tell us how safe the crossing is for everyone who wants to cross?**

The June log records two crashes in 10,000 crossings. In a doorstep survey, some would-be users say they detour. Detours never reach the counter.

| Competing reading | Initially | After the change |
|---|---|---|
| The crossing poses little risk to everyone who needs it. | unresolved | not-applicable |
| Avoidance may help explain the small recorded count. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reach | crossers | crossers, detouring neighbors | fail → pass |
| Window | June | June | pass (unchanged) |
| Base | 10000 | 1 | pass (unchanged) |
| Question | description | description | pass (unchanged) |

**Why these senses matter**

- Reach · [crossing exposure](../../tables/entries/traffic-exposure.md) — Avoidance removes a group before exposure starts.
- Window · [crash frequency](../../tables/entries/traffic-exposure.md) — Count events in the counter month.
- Base · [exposure based rate](../../tables/entries/traffic-exposure.md) — Each crossing contributes one opportunity, including repeat trips.
- Question · [generalization](../../tables/entries/sampling-generalization.md) — The first question is which group the count describes.
- Context · [unit rate](../../tables/entries/comparative-quantity.md) — A rate per crossing can be rescaled per 10,000 crossings without turning a trip into a distinct traveler.

**Initial reading** · The observed rate is 2 per 10,000 crossings. It cannot settle risk for detouring neighbors. Ask about unmade trips before extrapolating.

**Change one input** · Narrow the claim to recorded crossings in June.

**Groups named in the claim** · crossers, detouring neighbors → crossers. All other check inputs stay fixed.

**Revised reading** · The narrower rate is supported. Repeat trips still prevent treating it as a per-person risk, and no comparison defines what would count as low.

Trace `road-safety-initial` (incomplete) → `road-safety-revised` (complete).

## Program effectiveness

**Does an 80% completion rate among volunteers show that the workshop improved outcomes for everyone eligible?**

Of 100 eligible applicants, 40 volunteered and 32 of those finished the project by Friday. The other 60 had no follow-up. Staff suspect that motivation affected enrollment.

| Competing reading | Initially | After the change |
|---|---|---|
| The workshop made completion more likely. | unresolved | unresolved |
| Applicants likely to finish were also more likely to volunteer. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reach | volunteers | volunteers, nonparticipants | fail → pass |
| Window | first week | first week | pass (unchanged) |
| Base | 40 | 1 | pass (unchanged) |
| Question | causal effect | description | fail (unchanged) |

**Why these senses matter**

- Reach · [eligible nonparticipation](../../tables/entries/program-take-up.md) — Missing nonparticipants prevent a direct whole-cohort rate.
- Window · [outcome ascertainment](../../tables/entries/experimental-comparison.md) — Use the same Friday cutoff for all 40.
- Base · [application initiation](../../tables/entries/program-take-up.md) — The observed base is 40 volunteers, not all applicants.
- Question · [causal effect](../../tables/entries/causal-reasoning.md) — A single attendance group supplies no counterfactual.
- Context · [random allocation sequence](../../tables/entries/random-allocation.md) — A lottery for places would address the assignment question if its implementation and follow-up held.

**Initial reading** · Report 32 of 40 for volunteers. Both selection and the missing comparison block the promised effect.

**Change one input** · A register now follows all 100 people and records 30 more completions among the other 60. The originally reported rate still uses the 40 volunteers.

**Groups with follow-up or exposure data** · volunteers → volunteers, nonparticipants. All other check inputs stay fixed.

**Revised reading** · The register permits a separate cohort rate of 62 out of 100. The volunteer rate stays at 80%. Even 80% versus 50% leaves selection open. Seek comparable groups with a documented assignment process.

Trace `program-effectiveness-initial` (incomplete) → `program-effectiveness-revised` (incomplete).

## Rule fairness

**Is an equal time limit fair when applicants have different access needs?**

The complete July roster shows that all 24 applicants received ten minutes. Six used an interpreter within those ten minutes. The panel has yet to adopt a fairness criterion.

| Competing reading | Initially | After the change |
|---|---|---|
| Equal minutes satisfy a rule of equal treatment. | retained-option | not-applicable |
| Equal opportunity to answer could require extra time for interpretation. | retained-option | not-applicable |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reach | direct speakers, interpreter users | direct speakers, interpreter users | pass (unchanged) |
| Window | July | July | pass (unchanged) |
| Base | 24 | 1 | pass (unchanged) |
| Question | fairness | description | fail → pass |

**Why these senses matter**

- Reach · [target population](../../tables/entries/sampling-generalization.md) — Both groups appear on the roster.
- Window · [temporal availability](../../tables/entries/effective-access.md) — Check the same session series.
- Base · [proportion](../../tables/entries/comparative-quantity.md) — The roster is the base for the fraction receiving ten minutes.
- Question · [fairness](../../tables/entries/equality-equity-fairness-justice-desert.md) — A count cannot choose between equality and opportunity.
- Context · [moral demand](../../tables/entries/moral-dilemma.md) — Equal treatment and accommodation are separate demands. The record has yet to show that meeting both is impossible.

**Initial reading** · The panel agrees about the clock. It still has to defend a standard and measure usable answering time if opportunity matters.

**Change one input** · Replace the fairness question with whether everybody received ten minutes.

**Requested conclusion** · fairness → description. All other check inputs stay fixed.

**Revised reading** · The roster supports 24 out of 24. Restoring the word fair reopens the disagreement even with perfect coverage.

Trace `rule-fairness-initial` (incomplete) → `rule-fairness-revised` (complete).

## Missing exposure

**Can the yard report three near misses per thousand cart passages?**

The same camera logged three conflicts on the north lane last Tuesday. Its passage counter export is blank. Staff usually see about a thousand passes.

| Competing reading | Initially | After the change |
|---|---|---|
| The usual traffic level is an adequate base. | rejected | rejected |
| A delivery closure may have changed the number of passages that day. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reach | north lane | north lane | pass (unchanged) |
| Window | Tuesday | Tuesday | pass (unchanged) |
| Base | **unknown** | 1 | unresolved → pass |
| Question | description | description | pass (unchanged) |

**Why these senses matter**

- Reach · [conflict opportunity](../../tables/entries/traffic-exposure.md) — Only passages through the camera zone are eligible.
- Window · [frame timing](../../tables/entries/frame-coverage.md) — The two files refer to the same day.
- Base · [crossing exposure](../../tables/entries/traffic-exposure.md) — A blank reading carries no exposure count.
- Question · [rate](../../tables/entries/comparative-quantity.md) — The intended quantity is events per passage.

**Initial reading** · Keep three as a frequency. A typical day cannot fill the blank. Recover the recording or leave the rate open.

**Change one input** · A manual recount of that recording finds 600 passages.

**Denominator for the reported rate** · **unknown** → 600. All other check inputs stay fixed.

**Revised reading** · Three divided by 600 gives 5 per 1,000 passages. This changes the rate without adding an event.

Trace `missing-exposure-initial` (incomplete) → `missing-exposure-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
