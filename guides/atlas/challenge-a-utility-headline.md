# Whose electricity service improved, and over which period?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `challenge-a-utility-headline`

**For whom** · A reader auditing a public claim about outages, demand or electricity charges.

Translate the headline into a quantity for a named population over a fixed interval. Find the reference needed to calculate the change. Check for exclusions, shifted use and changes in the pricing or reporting basis.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Comparison | Evidence available for the contrast | covers every item in | Evidence needed for this claim | — |
| Distortion | Unresolved changes or offsets | shares nothing with | Changes that would defeat the stated comparison | — |

**Where to stop** · Reported improvements can differ between a customer and the system. These checks leave the value of an intervention and any financial decision to a separate assessment.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Storm year

**Can the city compare all-event minutes per customer across two years?**

Both annual reports include customer minutes and customers served. The second excludes designated major events. The first includes them. The headline refers to all recorded events.

| Competing reading | Initially | After the change |
|---|---|---|
| The annual means are comparable on the all-event basis. | rejected | selected |
| The change in major-event treatment distorts the comparison. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | customer minutes, customers served | customer minutes, customers served | pass (unchanged) |
| Distortion | major events omitted | major events omitted, changed service area | fail → pass |

**Why these senses matter**

- Comparison · [system average interruption duration](../../tables/entries/interruption-indices.md) — The numerator and denominator are both available.
- Distortion · [outage event count](../../tables/entries/interruption-indices.md) — The event set must be consistent with the all-event headline.
- Context · [outage](../../tables/entries/fault-defect-error-failure-incident-outage.md) — The same outage definition must govern inclusion in both years.

**Initial reading** · The arithmetic is possible. The event filters make the all-event interpretation unreliable.

**Change one input** · The utility releases a second-year all-event series on the same territory as the first.

**Unresolved changes or offsets** · major events omitted → none found. All other check inputs stay fixed.

**Revised reading** · Compare the two all-event means for the stated population. Keep the filtered series as a separate comparison.

Trace `storm-year-initial` (incomplete) → `storm-year-revised` (complete).

## Closed gallery

**Does the event estimate use a comparable baseline for the gallery?**

The gallery records load in the specified hour. Its report compares with a day when all galleries were open. One wing was scheduled to close during the event regardless of participation.

| Competing reading | Initially | After the change |
|---|---|---|
| The estimate isolates the proposed response under the comparison rule. | rejected | selected |
| The gallery schedule makes the baseline unrepresentative. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | event hour, reference hour | event hour, reference hour | pass (unchanged) |
| Distortion | different opening | different opening, holiday | fail → pass |

**Why these senses matter**

- Comparison · [observed event load](../../tables/entries/demand-response-baseline.md) — Both meter traces cover the same hour of day.
- Distortion · [baseline day selection](../../tables/entries/demand-response-baseline.md) — The exercise requires reference days with matching operations.
- Context · [counterfactual consequent](../../tables/entries/counterfactual-dependence.md) — The missing comparison is demand under the same schedule without a response.

**Initial reading** · The comparison includes a planned closure and cannot isolate the requested contrast.

**Change one input** · The analyst rebuilds the reference from comparable non-event days with the same wing closed.

**Unresolved changes or offsets** · different opening → none found. All other check inputs stay fixed.

**Revised reading** · The revised estimate satisfies the stated baseline rule. Treat the result as model-dependent.

Trace `closed-gallery-initial` (incomplete) → `closed-gallery-revised` (complete).

## Night shift

**Does the meter support a full-day saving equal to the afternoon reduction?**

The afternoon uses ten fewer kilowatt-hours. The first daily audit includes all other hours and reports no offsetting increases relative to a matched day. All other intervals appear unchanged.

| Competing reading | Initially | After the change |
|---|---|---|
| The full-day saving equals the afternoon reduction. | selected | rejected |
| Some consumption may have moved to the evening. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | before, event, after | before, event, after | pass (unchanged) |
| Distortion | none found | earlier increase, later increase | pass → fail |

**Why these senses matter**

- Comparison · [net energy change](../../tables/entries/load-shifting.md) — A daily energy claim needs the whole time profile.
- Distortion · [displaced consumption](../../tables/entries/load-shifting.md) — An offset would change the relationship between the event saving and the day's total.
- Context · [electrical energy transfer](../../tables/entries/electrical-quantity.md) — Energy transferred over separate hours can be summed on a common basis.

**Initial reading** · Under the initial ledger the daily reduction equals the afternoon difference.

**Change one input** · A corrected evening interval adds ten kilowatt-hours relative to the comparison day.

**Unresolved changes or offsets** · none found → later increase. All other check inputs stay fixed.

**Revised reading** · The afternoon change is now fully offset. Report shifted consumption and zero net daily savings.

Trace `night-shift-initial` (complete) → `night-shift-revised` (incomplete).

## New rate

**Can the office attribute its smaller bill solely to the new use pattern?**

The bills list monthly energy totals and fixed fees. The fictional tariff also charges peak demand. The demand detail is missing and the second month uses a revised rate.

| Competing reading | Initially | After the change |
|---|---|---|
| The records isolate the effect of changing the use pattern. | rejected | rejected |
| Missing demand detail and a rate revision prevent attribution. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | energy, fees | energy, fees, peak | fail → pass |
| Distortion | rate revision | rate revision, different billing length | fail (unchanged) |

**Why these senses matter**

- Comparison · [demand charge](../../tables/entries/electricity-tariff.md) — The calculation requires the billed peak as well as energy.
- Distortion · [bill comparison](../../tables/entries/electricity-tariff.md) — The use-pattern comparison requires one tariff over equal periods.
- Context · [price](../../tables/entries/cost-price-value-return.md) — A price change can move the amount billed even at identical usage.

**Initial reading** · The supplied totals neither reconstruct the charges nor hold prices fixed.

**Change one input** · An accompanying page lists the peak in each month, with the original rates still applied.

**Evidence available for the contrast** · energy, fees → energy, fees, peak. All other check inputs stay fixed.

**Revised reading** · The quantities now support repricing. Apply one schedule to both before reporting the use-pattern effect.

Trace `new-rate-initial` (incomplete) → `new-rate-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
