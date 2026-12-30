# Would this optical explanation survive a change of view?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `change-the-optical-geometry`

**For whom** · A photographer or demonstrator checking why light reaches a screen or disappears from it.

Reconstruct the light path and the relevant setting. Use a change of angle, position or aperture that makes the proposed effect predict a particular observation. Hold competing changes such as automatic exposure in check.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Geometry | Verified optical conditions | covers every item in | Conditions for the prediction | — |
| Response | Change measured | matches | Change predicted by the account | — |

**Where to stop** · An optical prediction depends on idealizations about surfaces, media and instruments. A visual resemblance alone need not identify the process.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Pond filter

**Did rotating the filter selectively reduce the reflection?**

The camera views a pond obliquely. With exposure locked, the photographer rotates the filter. Both the reflection and a reference patch dim by the same proportion.

| Competing reading | Initially | After the change |
|---|---|---|
| The test shows selective glare reduction. | rejected | selected |
| The test records only common dimming. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Geometry | rotated axis, fixed exposure | rotated axis, fixed exposure | pass (unchanged) |
| Response | equal dimming | reflection dims more | fail → pass |

**Why these senses matter**

- Geometry · [analyzer axis](../../tables/entries/polarized-reflection.md) — A controlled turn changes the selected polarization while keeping the camera settings stable.
- Response · [glare contrast](../../tables/entries/polarized-reflection.md) — The comparison requires a changed ratio of reflected to reference brightness.
- Context · [capture level](../../tables/entries/camera-exposure.md) — Recorded capture level can move with exposure independently of the optical effect.

**Initial reading** · The common loss gives no selective evidence.

**Change one input** · A second controlled orientation reduces the reflection by half while the reference patch changes very little.

**Change measured** · equal dimming → reflection dims more. All other check inputs stay fixed.

**Revised reading** · The differential change supports selective attenuation under this geometry.

Trace `pond-filter-initial` (incomplete) → `pond-filter-revised` (complete).

## Screen focus

**Should this lens project the object onto the screen?**

A ten-centimeter converging lens views a real object twenty centimeters in front. A screen twenty centimeters beyond shows an inverted sharp image.

| Competing reading | Initially | After the change |
|---|---|---|
| The projection agrees with the thin-lens model. | selected | rejected |
| The screen claim conflicts with the specified setup. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Geometry | converging lens, twice focal distance | converging lens, twice focal distance | pass (unchanged) |
| Response | sharp inverted image | sharp inverted image | pass → fail |

**Why these senses matter**

- Geometry · [object position](../../tables/entries/real-virtual-image.md) — The object lies at twice the focal distance of this lens.
- Response · [screen test](../../tables/entries/real-virtual-image.md) — Symmetry in the thin-lens relation puts a real inverted image at the same distance beyond.
- Context · [focus distance](../../tables/entries/depth-of-field.md) — Object distance and the plane set for sharp focus must be distinguished.

**Initial reading** · The observed image matches the stated geometry.

**Change one input** · A corrected photograph shows an upright projection with the same single lens, object and screen labels.

**Change measured** · sharp inverted image → upright sharp image. All other check inputs stay fixed.

**Revised reading** · The reported orientation needs another optical element or a correction to the setup.

Trace `screen-focus-initial` (complete) → `screen-focus-revised` (incomplete).

## Aperture pair

**Does doubling the aperture give the predicted change in angular separation?**

A simulation uses a circular diffraction-limited aperture at fixed wavelength. The diameter doubles. The recorded Rayleigh separation drops from 6.1 to 3.05 microradians.

| Competing reading | Initially | After the change |
|---|---|---|
| The response agrees with aperture-limited resolution. | selected | rejected |
| The response does not have the expected scaling. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Geometry | circular, diameter doubled, fixed wavelength | circular, diameter doubled, fixed wavelength | pass (unchanged) |
| Response | halved | halved | pass → fail |

**Why these senses matter**

- Geometry · [clear aperture](../../tables/entries/diffraction-resolution.md) — Only the denominator of the Rayleigh estimate doubles.
- Response · [angular resolution](../../tables/entries/diffraction-resolution.md) — At fixed wavelength the threshold varies inversely with diameter.
- Context · [wavelength](../../tables/entries/periodic-wave-quantity.md) — Wavelength and diameter must first be expressed in compatible length units.

**Initial reading** · The measured ratio fits the diffraction model.

**Change one input** · An amended readout keeps the separation at 6.1 microradians after doubling the aperture.

**Change measured** · halved → unchanged. All other check inputs stay fixed.

**Revised reading** · Look for a display or sampling limit, or a mislabeled quantity. The simple prediction fails for this readout.

Trace `aperture-pair-initial` (complete) → `aperture-pair-revised` (incomplete).

## Glass boundary

**Does the simulation show the predicted internal reflection?**

Light travels from glass of index 1.5 into air at 50 degrees from the normal. The interface is smooth and ideal. The output pane is obscured.

| Competing reading | Initially | After the change |
|---|---|---|
| The simulation displays the expected regime. | unresolved | selected |
| The pane shows a transmitted traveling beam contrary to the model. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Geometry | higher to lower, above critical, ideal interface | higher to lower, above critical, ideal interface | pass (unchanged) |
| Response | **unknown** | no transmitted beam | unresolved → pass |

**Why these senses matter**

- Geometry · [index step](../../tables/entries/critical-angle.md) — The light starts in the denser optical medium and exceeds the critical angle.
- Response · [internal reflection](../../tables/entries/critical-angle.md) — The predicted change is disappearance of a propagating transmitted beam.
- Context · [angle](../../tables/entries/geometric-reference-structure.md) — The angle convention places zero incidence along the normal.

**Initial reading** · The physical prediction is clear. The actual output remains unseen.

**Change one input** · The saved display shows a reflected ray and no transmitted traveling beam.

**Change measured** · **unknown** → no transmitted beam. All other check inputs stay fixed.

**Revised reading** · The displayed result agrees with the ideal model.

Trace `glass-boundary-initial` (incomplete) → `glass-boundary-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
