# Which comparison would make this judgment fair?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `restore-the-comparison`

**For whom** · A reviewer checking a confident retrospective assessment or estimate.

Put back the benchmark a vivid story can obscure. Establish which information belongs on each side and look for the particular discrepancy claimed. Name any change that prevents a fair comparison.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Benchmark | Comparison facts supplied | covers every item in | Facts needed for a fair comparison | — |
| Pattern | Observed direction of the judgment | matches | Direction predicted by this account | — |

**Where to stop** · A comparison can reveal a signature of bias in a judgment. Evidence about the individual’s mental process needs a stronger design.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the retrospective evaluation show a shift in remembered expectations?](#program-score)

## Exhibit review

**Do the ratings fit a pattern of outcome bias?**

Two panels receive identical planning files with the same location options. Only the second hears that rain ruined attendance. It rates the choice lower.

| Competing reading | Initially | After the change |
|---|---|---|
| The contrast fits a response to the bad ending. | selected | rejected |
| The panels also received different evidence about what the planner knew. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Benchmark | same file, same options | same file, same options | pass → fail |
| Pattern | lower after bad ending | lower after bad ending | pass (unchanged) |

**Why these senses matter**

- Benchmark · [decision file](../../tables/entries/outcome-bias.md) — A fair comparison holds available information and actions fixed.
- Pattern · [decision rating](../../tables/entries/outcome-bias.md) — The disputed judgment concerns quality of the choice.
- Context · [foresight record](../../tables/entries/hindsight-bias.md) — A contemporaneous record can establish what was known before the event.

**Initial reading** · The rating change fits an outcome effect under this comparison.

**Change one input** · The second packet also contains a severe forecast shown to the planner before the decision.

**Comparison facts supplied** · same file, same options → same options. All other check inputs stay fixed.

**Revised reading** · The forecast gives the panel a substantive new reason to question the decision. The outcome effect is no longer isolated.

Trace `exhibit-review-initial` (complete) → `exhibit-review-revised` (incomplete).

## Musician count

**Does this pair of estimates violate the subset rule?**

A poll asks about the same hundred residents. The phrase musicians includes those who teach. The estimates are 18 musicians and 23 musicians who teach.

| Competing reading | Initially | After the change |
|---|---|---|
| The estimates reverse a required probability ordering. | selected | rejected |
| The estimates respect the subset bound. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Benchmark | same residents, inclusive musicians | same residents, inclusive musicians | pass (unchanged) |
| Pattern | joint higher | joint higher | pass → fail |

**Why these senses matter**

- Benchmark · [inclusive event](../../tables/entries/conjunction-fallacy.md) — Every teaching musician belongs to the first count.
- Pattern · [subset violation](../../tables/entries/conjunction-fallacy.md) — The estimated joint count exceeds the whole category by five.
- Context · [event probability](../../tables/entries/probability-risk-uncertainty.md) — Both counts represent event frequencies on a common base.

**Initial reading** · Twenty-three cannot be contained in eighteen.

**Change one input** · The respondent corrects the second estimate to thirteen, keeping the first at eighteen.

**Observed direction of the judgment** · joint higher → joint lower. All other check inputs stay fixed.

**Revised reading** · The subset violation disappears. The counts can still be empirically inaccurate.

Trace `musician-count-initial` (complete) → `musician-count-revised` (incomplete).

## Proof schedule

**Does this series support a planning-fallacy interpretation?**

Six similar proofs took longer than the next six estimates allow. The next six also overran those estimates. The time records include approvals on both sides. An editor remembers the estimates as honest forecasts.

| Competing reading | Initially | After the change |
|---|---|---|
| The pattern fits repeated optimistic forecasting. | selected | rejected |
| The dates were targets whose purpose was to motivate the team. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Benchmark | comparable jobs, same clock, forecasts | comparable jobs, same clock, forecasts | pass → fail |
| Pattern | forecast shorter | forecast shorter | pass (unchanged) |

**Why these senses matter**

- Benchmark · [reference class duration](../../tables/entries/planning-fallacy.md) — Forecasts and actual durations need a matched reference class and time convention.
- Pattern · [optimistic gap](../../tables/entries/planning-fallacy.md) — Underestimation must consistently point in the same direction.
- Context · [forecast](../../tables/entries/prediction-forecast-conditional-projection-backtest-skill.md) — A forecast expresses an expectation about what will occur.

**Initial reading** · On the editor’s account the repeated gap fits optimistic forecasting.

**Change one input** · A planning note describes these dates as stretch targets and gives separate realistic estimates.

**Comparison facts supplied** · comparable jobs, same clock, forecasts → comparable jobs, same clock, targets. All other check inputs stay fixed.

**Revised reading** · The short dates alone cannot establish a forecasting bias. Compare the forecasts with actual durations.

Trace `proof-schedule-initial` (complete) → `proof-schedule-revised` (incomplete).

## Program score

**Does the retrospective evaluation show a shift in remembered expectations?**

A program file records an advance estimate. After a disappointing result, the director recalls having predicted a lower outcome. The recalled value is closer to what happened than the written one.

| Competing reading | Initially | After the change |
|---|---|---|
| The recalled forecast shifted toward the outcome. | selected | rejected |
| The two accounts describe different targets. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Benchmark | advance estimate, same target | advance estimate, same target | pass → fail |
| Pattern | toward outcome | toward outcome | pass (unchanged) |

**Why these senses matter**

- Benchmark · [baseline](../../tables/entries/evaluation-measure-scale-criterion.md) — A fixed baseline is necessary before comparing remembered expectations.
- Pattern · [reconstructed forecast](../../tables/entries/hindsight-bias.md) — The recalled prediction is closer to the known result.
- Context · [decision file](../../tables/entries/outcome-bias.md) — The decision file can preserve a forecast made before the ending was available.

**Initial reading** · The reconstruction is consistent with a hindsight shift.

**Change one input** · The director’s original notes reveal that the recalled number pertains to evening sessions and the filed number to all sessions.

**Comparison facts supplied** · advance estimate, same target → advance estimate, different target. All other check inputs stay fixed.

**Revised reading** · The values no longer share a target. The gap cannot diagnose a shift in recall.

Trace `program-score-initial` (complete) → `program-score-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
