# Would the monitor have raised this alert at the time?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `challenge-a-live-alert`

**For whom** · A maintainer auditing a historical replay of a live sensor stream.

Stop the record immediately before the reading. Check which values were available for the reference and whether the declared scoring rule can be reproduced. Log the alert before changing any baseline that is meant to exclude the new point.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Cutoff | Last observation used for the prior state | falls strictly before | Time step being scored | time steps |
| Rule | Calculation evidence present | covers every item in | Calculation needed for this monitor | — |

**Where to stop** · An alarm calls for investigation. A seasonal spike, a process change and a recording error require different responses. Set thresholds using the cost of missed and false alerts in the intended task.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Noon spike

**Could the noon warning have been produced online?**

The warning for step 12 compares a reading of 103 with an upper limit of 95 and logs a breach. The reference fit includes observations through step 13.

| Competing reading | Initially | After the change |
|---|---|---|
| The historical run is an admissible live replay. | rejected | selected |
| The reference contains information from the future. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cutoff | 13 | 12 | fail → pass |
| Rule | time-specific limit, breach recorded | time-specific limit, breach recorded | pass (unchanged) |

**Why these senses matter**

- Cutoff · [forecast origin](../../tables/entries/online-anomaly-score.md) — A forecast for step 12 must use observations ending before that step.
- Rule · [alert band](../../tables/entries/online-anomaly-score.md) — A threshold tied to the target hour and a recorded comparison define the warning.
- Context · [backtest](../../tables/entries/prediction-forecast-conditional-projection-backtest-skill.md) — A backtest can look convincing even when its training window reaches ahead.

**Initial reading** · The calculation sees the future and cannot establish a live warning.

**Change one input** · A replay freezes the model at step 11 and independently reproduces the same limit and breach.

**Last observation used for the prior state** · 13 → 11. All other check inputs stay fixed.

**Revised reading** · The warning is now reproducible from earlier observations.

Trace `noon-spike-initial` (incomplete) → `noon-spike-revised` (complete).

## Zero scale

**Can the monitor issue a standardized score at step nine?**

The reference ends at step eight. All reference values are ten. The new value is fifteen. The rule divides its departure by the earlier standard deviation.

| Competing reading | Initially | After the change |
|---|---|---|
| The rule yields a defined standardized departure. | rejected | selected |
| The denominator prevents a valid score. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cutoff | 8 | 9 | pass (unchanged) |
| Rule | center measured | center measured, positive scale | fail → pass |

**Why these senses matter**

- Cutoff · [score reference](../../tables/entries/standardized-residual.md) — The candidate has been kept out of the reference set.
- Rule · [score scale](../../tables/entries/standardized-residual.md) — A constant reference has zero standard deviation, making the stated division undefined.
- Context · [standard deviation](../../tables/entries/statistical-summary-interval.md) — Standard deviation measures spread in the readings’ original unit.

**Initial reading** · The gap is five units but no finite z score follows from this rule.

**Change one input** · Corrected earlier data give the same mean and a positive reference deviation of two units.

**Calculation evidence present** · center measured → center measured, positive scale. All other check inputs stay fixed.

**Revised reading** · The score is now positive 2.5. The alarm rule remains a separate decision.

Trace `zero-scale-initial` (incomplete) → `zero-scale-revised` (complete).

## Drift history

**Can the recorded drift warning be replayed?**

The prior weighted state is labeled step 25 for a reading at step 26. The weight is recorded. A chart note fails to identify which kind of limits were used.

| Competing reading | Initially | After the change |
|---|---|---|
| The warning meets the stated weighted-monitor procedure. | unresolved | rejected |
| The warning applies limits for the raw series. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cutoff | 25 | 26 | pass (unchanged) |
| Rule | **unknown** | known weight, weighted limits | unresolved → fail |

**Why these senses matter**

- Cutoff · [prior monitor state](../../tables/entries/exponential-monitor.md) — The previous state must precede the update even though the chart then tests the updated value.
- Rule · [monitor limits](../../tables/entries/exponential-monitor.md) — The monitoring limits must be specified for the smoothed statistic.
- Context · [control history](../../tables/entries/check-standard.md) — A control history should preserve which procedure generated each departure.

**Initial reading** · The state order is credible. The limits are unverified.

**Change one input** · The chart configuration identifies the limits as those for unweighted observations.

**Calculation evidence present** · **unknown** → known weight, raw limits. All other check inputs stay fixed.

**Revised reading** · This is a different monitoring rule. Recompute the warning with the intended limits.

Trace `drift-history-initial` (incomplete) → `drift-history-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
