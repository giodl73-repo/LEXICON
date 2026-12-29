# Which property does this test actually establish?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-a-material-test`

**For whom** · A reader comparing material claims made from recorded test curves.

Identify the part of the curve or dimensional change used in the claim. Reconstruct specimen geometry, boundary conditions and the comparison point. Check whether the property could change when those conditions change.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Feature | Features recorded by the test | includes | Feature the proposed property requires | — |
| Condition | Comparison condition in the record | matches | Condition required for interpretation | — |

**Where to stop** · The cases compare documented measurements under simplified assumptions. They cannot qualify a material or specify an acceptable design load.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Two rods

**Can the recorded slopes be compared as Young's moduli?**

Both pulls remain in the verified linear elastic range. The archive has force and extension traces for rods of unequal area but lacks dimensions. The question concerns material slopes.

| Competing reading | Initially | After the change |
|---|---|---|
| The slopes are ready for a modulus comparison. | rejected | selected |
| The traces still describe specimen stiffness. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Feature | force extension | stress strain | fail → pass |
| Condition | linear elastic | linear elastic | pass (unchanged) |

**Why these senses matter**

- Feature · [young modulus](../../tables/entries/elastic-modulus.md) — A material slope needs force and displacement normalized by specimen dimensions.
- Condition · [linear elastic slope](../../tables/entries/elastic-modulus.md) — The verified segment matches the required response range.
- Context · [stress](../../tables/entries/matter-load-measure.md) — Stress removes the dependence on loaded area in this uniaxial comparison.

**Initial reading** · The segment is appropriate. The raw traces still confound geometry with material response.

**Change one input** · Certified dimensional records allow the archive to supply normalized stress and strain curves for both rods.

**Features recorded by the test** · force extension → force extension, stress strain. All other check inputs stay fixed.

**Revised reading** · Compare the slopes of the normalized linear segments under the common test conditions.

Trace `two-rods-initial` (incomplete) → `two-rods-revised` (complete).

## Warmed strip

**May the strip's recorded movement be used as free expansion?**

The file gives initial length, measured material temperature change and end displacement. The fixture log says both ends were held. The comparison assumes a freely moving end.

| Competing reading | Initially | After the change |
|---|---|---|
| The measured movement represents free expansion. | rejected | selected |
| The fixture restrained the change in length. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Feature | temperature change, displacement, length | temperature change | pass (unchanged) |
| Condition | fixed ends | free end | fail → pass |

**Why these senses matter**

- Feature · [temperature increment](../../tables/entries/thermal-expansion.md) — The material temperature change is documented for this interval.
- Condition · [thermal restraint](../../tables/entries/thermal-expansion.md) — The endpoint condition governs how expansion appears as motion.
- Context · [temperature](../../tables/entries/thermal-quantity.md) — The record concerns the material's temperature, which can differ from the room reading.

**Initial reading** · The thermal observations are present. Fixed ends make the free-movement inference unsuitable.

**Change one input** · A fixture photograph for this specimen shows a released sliding end. The fixed-end note belongs to a different test.

**Comparison condition in the record** · fixed ends → free end. All other check inputs stay fixed.

**Revised reading** · Use the displacement as the recorded free movement for the stated temperature interval under the exercise assumptions.

Trace `warmed-strip-initial` (incomplete) → `warmed-strip-revised` (complete).

## Offset mark

**Can the two certificates compare yield using the same offset?**

Both certificates list a stress at a declared offset and a separate peak. The procurement review asks for the same 0.2 percent offset criterion. Both headings initially state that criterion.

| Competing reading | Initially | After the change |
|---|---|---|
| The certificates give comparable offset yield values. | selected | rejected |
| The second may use another offset convention. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Feature | offset stress, peak stress | offset stress | pass (unchanged) |
| Condition | point two percent | point two percent | pass → fail |

**Why these senses matter**

- Feature · [yield strength](../../tables/entries/yield-and-ultimate-strength.md) — A peak alone could not supply the desired property.
- Condition · [yield criterion](../../tables/entries/yield-and-ultimate-strength.md) — The offset fixes which intersection defines yield.
- Context · [stress](../../tables/entries/matter-load-measure.md) — Both results are stresses on the same area basis.

**Initial reading** · The stated headings support comparison of the two yield values.

**Change one input** · The original second certificate shows a 0.1 percent offset. Its copied heading was incorrect.

**Comparison condition in the record** · point two percent → point one percent. All other check inputs stay fixed.

**Revised reading** · The two yield values use different conventions. Recover a common offset result before ranking them.

Trace `offset-mark-initial` (complete) → `offset-mark-revised` (incomplete).

## Broken samples

**Can the archive rank tensile energy absorption at room temperature?**

The archive contains only final elongation for sample B, tested cold. Sample A has a full room-temperature stress-strain curve. The comparison requires full curves under matched room conditions.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair supports a ranking of tensile toughness. | rejected | rejected |
| The second sample lacks both the curve and the required temperature. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Feature | elongation | full curve | fail → pass |
| Condition | cold | room | fail (unchanged) |

**Why these senses matter**

- Feature · [tensile toughness](../../tables/entries/ductility-and-toughness.md) — Tensile energy absorption depends on stress over the strain history.
- Condition · [fracture test condition](../../tables/entries/ductility-and-toughness.md) — The requested comparison fixes temperature.
- Context · [energy](../../tables/entries/work-energy-power.md) — Energy absorption cannot be derived from a terminal displacement alone.

**Initial reading** · Neither the required energy evidence nor the matched temperature is present for B.

**Change one input** · The full cold-test curve for B is recovered from the instrument archive.

**Features recorded by the test** · elongation → elongation, full curve. All other check inputs stay fixed.

**Revised reading** · The curve now permits a cold-test energy estimate. Its temperature still differs from A's.

Trace `broken-samples-initial` (incomplete) → `broken-samples-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
