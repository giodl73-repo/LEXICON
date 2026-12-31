# Can the recorded data still contain the requested detail?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-the-signal-chain`

**For whom** · A technician checking why a recorded tone or pulse looks different from its source.

Follow the signal through conditioning, sampling and conversion. Check the stage at which the needed distinction must survive. Then inspect a measured response at that stage against the stated criterion.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Stage | Stage inspected | matches | Stage the claim concerns | — |
| Evidence | Response checks documented | covers every item in | Checks needed for the claimed fidelity | — |

**Where to stop** · Later processing can use retained information. When two inputs become indistinguishable, reconstructing one of them needs additional assumptions or another measurement.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the logger report a calibrated signal at the sensor output?](#logger-signal)

## Vibration log

**Does the filter protect the 300-hertz measurement?**

A logger takes 1,000 samples per second. A filter design passes 300 hertz and suppresses 700 hertz. The wiring sheet places it after conversion at the final sample rate.

| Competing reading | Initially | After the change |
|---|---|---|
| The filter protects the signal against this alias. | rejected | selected |
| The filtering comes too late to separate the tones. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | after sampling | before sampling | fail → pass |
| Evidence | passes 300, rejects 700 | passes 300, rejects 700 | pass (unchanged) |

**Why these senses matter**

- Stage · [prefilter position](../../tables/entries/antialias-filter.md) — The unwanted component can fold into the measured band at conversion.
- Evidence · [rejection test](../../tables/entries/antialias-filter.md) — A test of the proposed filter in isolation confirms the required response.
- Context · [alias peak](../../tables/entries/period-alias.md) — The recorded peak could represent a higher-frequency input.

**Initial reading** · The filter response is suitable but its placement leaves the ambiguity.

**Change one input** · A redesign puts the tested analog filter upstream of the sampler with the same measured response.

**Stage inspected** · after sampling → before sampling. All other check inputs stay fixed.

**Revised reading** · The unwanted input is now attenuated before the two sampled representations could coincide.

Trace `vibration-log-initial` (incomplete) → `vibration-log-revised` (complete).

## Flat pulses

**Does the reduced gain preserve the two test peaks?**

The converter clips above two volts. At the reduced gain the two reference pulses should produce 1.2 and 1.6 volts. The report describes the input connector but tests only the plot display.

| Competing reading | Initially | After the change |
|---|---|---|
| The report verifies the converter input response. | rejected | selected |
| The evidence comes from a different stage. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | display | converter input | fail → pass |
| Evidence | two distinct peaks, proportional response | two distinct peaks, proportional response | pass (unchanged) |

**Why these senses matter**

- Stage · [gain path](../../tables/entries/converter-clipping.md) — The comparison requires a check before conversion.
- Evidence · [linearity check](../../tables/entries/converter-clipping.md) — The response test needs to separate both amplitudes at the named stage.
- Context · [potential difference](../../tables/entries/electrical-quantity.md) — Potential differences have to be tied to a particular pair of terminals.

**Initial reading** · The plot test alone cannot verify the input voltage.

**Change one input** · A calibrated measurement at the converter input shows the two proportional peaks at 1.2 and 1.6 volts.

**Stage inspected** · display → converter input. All other check inputs stay fixed.

**Revised reading** · The measured peaks fit the available range at that stage.

Trace `flat-pulses-initial` (incomplete) → `flat-pulses-revised` (complete).

## Speaker band

**Has the replacement filter met both specified amplitude tests?**

The test bench measures the output of the filter itself. The report verifies stopband rejection. The page for passband variation is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The response meets both requested limits. | unresolved | rejected |
| One of the specified tests failed. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | filter output | filter output | pass (unchanged) |
| Evidence | **unknown** | rejection passes, passband passes | unresolved → fail |

**Why these senses matter**

- Stage · [stopband test](../../tables/entries/filter-response.md) — The question concerns the filter before the amplifier and speaker.
- Evidence · [passband tolerance](../../tables/entries/filter-response.md) — Both requirements must be documented for this acceptance claim.
- Context · [verification](../../tables/entries/requirement-specification-verification-validation.md) — Verification links a test outcome to the requirement it addresses.

**Initial reading** · The stopband passes. The other result is unresolved.

**Change one input** · The recovered sweep shows excessive passband variation.

**Response checks documented** · **unknown** → rejection passes, passband fails. All other check inputs stay fixed.

**Revised reading** · The filter fails the pair of requirements even though it rejects the unwanted band.

Trace `speaker-band-initial` (incomplete) → `speaker-band-revised` (incomplete).

## Logger signal

**Can the logger report a calibrated signal at the sensor output?**

An operator measures a reference tone at the sensor output. A second tone check passes there too. The current calibration record applies to that measurement point.

| Competing reading | Initially | After the change |
|---|---|---|
| The report supports the requested calibrated comparison. | selected | rejected |
| A different point in the chain was checked. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Stage | sensor output | sensor output | pass → fail |
| Evidence | current calibration, two test tones | current calibration, two test tones | pass (unchanged) |

**Why these senses matter**

- Stage · [signal](../../tables/entries/information-data-signal-noise.md) — The signal must be observed at the location named in the report.
- Evidence · [metrological calibration](../../tables/entries/measurement-quality.md) — Both matching test records and a valid calibration are requested.
- Context · [gain path](../../tables/entries/converter-clipping.md) — An intervening gain stage could change the amplitude after the sensor.

**Initial reading** · The two checks and their calibration apply at the required point.

**Change one input** · The record is corrected. Both probes and the applicable calibration were at the amplifier output.

**Stage inspected** · sensor output → amplifier output. All other check inputs stay fixed.

**Revised reading** · The downstream data cannot establish the sensor-output values without the intervening transfer relation.

Trace `logger-signal-initial` (complete) → `logger-signal-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
