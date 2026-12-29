# Does the recorded lighting match the reference display?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-like-readings`

**For whom** · An exhibition researcher comparing two measurement sheets.

Verify that each number describes the requested quantity under comparable conditions. Check the absolute percentage difference from the stated positive reference against the study's tolerance. A close number cannot rescue a comparison of unlike quantities.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Quantity and measurement basis documented | matches | Basis specified in the comparison | — |
| Gap | Reported absolute difference from reference | is at most | Largest difference accepted in this study | percent |

**Where to stop** · The examples use invented tolerances for matching records. They supply no preservation limits, predictions of damage or recommendations for lighting an object. Recompute a reported percentage if the reference changes.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the report establish that the two lamp housings match in temperature within one percent?](#power-to-temperature)

## Sloping page

**Do the recorded readings establish a match at page center within five percent?**

The reference is 100 lux at the page center. A second sheet gives 104 lux and a four percent difference. Both measurements are marked as taken in the plane of the page.

| Competing reading | Initially | After the change |
|---|---|---|
| The second measurement meets the study's matching rule. | selected | rejected |
| The readings were taken in different planes. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | page center in page plane | page center in page plane | pass → fail |
| Gap | 4 | 5 | pass (unchanged) |

**Why these senses matter**

- Basis · [receiving plane](../../tables/entries/illuminance.md) — The orientation and location belong to the comparison.
- Gap · [lux reading](../../tables/entries/illuminance.md) — The difference of four lux is four percent of the reference.
- Context · [task illumination](../../tables/entries/architectural-daylighting.md) — The relevant illumination is the light arriving at the reading surface.

**Initial reading** · The reported gap is within tolerance on the same basis.

**Change one input** · A photograph of the second measurement shows the sensor on the horizontal desk beside the inclined page.

**Quantity and measurement basis documented** · page center in page plane → horizontal desk. All other check inputs stay fixed.

**Revised reading** · The arithmetic remains correct for the two recorded numbers. The second location cannot establish a match at the page.

Trace `sloping-page-initial` (complete) → `sloping-page-revised` (incomplete).

## Late opening

**Does the second day's total fall within ten percent of 200 lux-hours?**

The comparison covers a full day at the same surface. The second log records 40 lux for five hours, 20 lux for one more and zero for the rest. Its total is 220 lux-hours.

| Competing reading | Initially | After the change |
|---|---|---|
| The full-day total meets the matching rule. | selected | rejected |
| The total exceeds the stated tolerance. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | same surface and full day | same surface and full day | pass (unchanged) |
| Gap | 10 | 10 | pass → fail |

**Why these senses matter**

- Basis · [photometric interval](../../tables/entries/luminous-exposure.md) — The comparison includes all intervals in each day.
- Gap · [lux hour total](../../tables/entries/luminous-exposure.md) — The additional 20 lux-hours amount to exactly ten percent of 200.
- Context · [aggregation grain](../../tables/entries/observation-grain.md) — The grain of a daily total differs from that of a spot reading.

**Initial reading** · Equality at the upper bound qualifies under the study rule.

**Change one input** · A late opening replaces an hour of darkness with another hour at 20 lux. The revised total is 240 lux-hours, a difference of 40 from 200.

**Reported absolute difference from reference** · 10 → 20. All other check inputs stay fixed.

**Revised reading** · The full-day difference is now twenty percent, outside this matching rule.

Trace `late-opening-initial` (complete) → `late-opening-revised` (incomplete).

## Three thousand

**Does the second lamp meet the study's tolerance for correlated color temperature?**

The first report gives 3000 K. The second reports 3090 K by the same colorimetric method. Both include separate spectral plots. The study initially allows a two percent gap.

| Competing reading | Initially | After the change |
|---|---|---|
| The ratings agree within the given tolerance. | rejected | selected |
| The difference in the ratings is too large. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | correlated color temperature | correlated color temperature | pass (unchanged) |
| Gap | 3 | 2 | fail → pass |

**Why these senses matter**

- Basis · [color temperature rating](../../tables/entries/correlated-color-temperature.md) — The comparison uses the rating only, independently of the richer spectral plots.
- Gap · [spectral comparison](../../tables/entries/correlated-color-temperature.md) — The difference of 90 K is three percent of 3000 K.
- Context · [spectrum](../../tables/entries/periodic-wave-quantity.md) — The full spectrum can differ even when two summary values coincide.

**Initial reading** · The three percent gap exceeds the study tolerance.

**Change one input** · The researchers widen the tolerance to three percent and leave both ratings unchanged.

**Largest difference accepted in this study** · 2 → 3. All other check inputs stay fixed.

**Revised reading** · The same difference now qualifies at the boundary. The relaxed rule provides no evidence of identical spectra.

Trace `three-thousand-initial` (incomplete) → `three-thousand-revised` (complete).

## Power to temperature

**Does the report establish that the two lamp housings match in temperature within one percent?**

The study requests housing temperatures in kelvin. A sheet headed input power gives 300 W and 303 W. Its calculated numerical difference is one percent of the first reading.

| Competing reading | Initially | After the change |
|---|---|---|
| The report supports a temperature match. | rejected | selected |
| The reported difference concerns electrical input. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | electrical input power | housing temperature | fail → pass |
| Gap | 1 | 1 | pass (unchanged) |

**Why these senses matter**

- Basis · [electrical power](../../tables/entries/electrical-quantity.md) — The recorded quantity is a rate of energy transfer.
- Gap · [temperature](../../tables/entries/thermal-quantity.md) — A one percent gap is at the numerical boundary. It needs to refer to temperatures on the specified scale.
- Context · [color temperature rating](../../tables/entries/correlated-color-temperature.md) — A color temperature rating would introduce yet another quantity.

**Initial reading** · The figures compare input powers. The housing temperatures remain unknown.

**Change one input** · The technician supplies the correct sheet. It gives measured housing temperatures of 300 K and 303 K under matched conditions and the same one percent difference.

**Quantity and measurement basis documented** · electrical input power → housing temperature. All other check inputs stay fixed.

**Revised reading** · The actual temperature readings now establish the requested match. The power figures alone did not.

Trace `power-to-temperature-initial` (incomplete) → `power-to-temperature-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
