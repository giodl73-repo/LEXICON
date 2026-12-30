# Can a test piece stand in for the material at this location?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `qualify-the-material-sample`

**For whom** · A manufacturing reviewer deciding whether a reported property belongs to the part in question.

Trace the specimen to the material and manufacturing history under review. Match the location or direction in the test to the property claim. Limit any transfer to the conditions the record establishes.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| History | Processing details established | covers every item in | History needed for comparison | — |
| Location | Region or orientation represented | matches | Region or orientation in the claim | — |

**Where to stop** · A matching specimen supports a comparison for the stated property. It does not qualify a component for service or supply a process specification.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the roughness trace represent the strip along the rolling direction?](#surface-strip)

## Upright coupon

**Does the coupon directly represent loading across the layers?**

Coupon and part share material, build settings and final treatment. The drawing calls for evidence with tension across layer planes. The test report gives a load parallel to them.

| Competing reading | Initially | After the change |
|---|---|---|
| This test represents the stated direction. | rejected | selected |
| The property was measured on a different axis. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | same material, same build, same treatment | same material, same build, same treatment | pass (unchanged) |
| Location | along layers | across layers | fail → pass |

**Why these senses matter**

- History · [build history](../../tables/entries/build-direction.md) — The process history is common to the intended comparison.
- Location · [loading axis](../../tables/entries/build-direction.md) — The loading direction is the discriminating condition.
- Context · [yield strength](../../tables/entries/yield-and-ultimate-strength.md) — The reported yield response belongs to the tested specimen and loading convention.

**Initial reading** · The history fits, but the orientation does not.

**Change one input** · A second coupon log documents a test normal to the layers from the same build and treatment.

**Region or orientation represented** · along layers → across layers. All other check inputs stay fixed.

**Revised reading** · That test directly addresses the claimed direction, within its own specimen limits.

Trace `upright-coupon-initial` (incomplete) → `upright-coupon-revised` (complete).

## Shaft interior

**Does this hardness result represent the tempered core?**

The section map places the indentation in the core. The only treatment record mentions hardening. The project asks for hardness after the specified temper.

| Competing reading | Initially | After the change |
|---|---|---|
| This is a documented core result for the final condition. | rejected | selected |
| The record has yet to establish the final treatment. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | hardening | hardening, temper | fail → pass |
| Location | core | core | pass (unchanged) |

**Why these senses matter**

- History · [temper history](../../tables/entries/tempered-steel-state.md) — A hardened result alone could precede the later change of state.
- Location · [hardness location](../../tables/entries/tempered-steel-state.md) — The hardness claim concerns the interior of this specimen.
- Context · [tensile toughness](../../tables/entries/ductility-and-toughness.md) — A separate test would be required for any claim about tensile toughness.

**Initial reading** · The location fits but the final condition is unverified.

**Change one input** · An indexed treatment log shows tempering before the recorded indentation on this section.

**Processing details established** · hardening → hardening, temper. All other check inputs stay fixed.

**Revised reading** · The result now belongs to the requested region and processing state.

Trace `shaft-interior-initial` (incomplete) → `shaft-interior-revised` (complete).

## Joint section

**Is the low reading from the heat-affected zone?**

The section shows a welding thermal cycle that altered the adjacent parent material. The reported indentation location is hidden by a damaged scale.

| Competing reading | Initially | After the change |
|---|---|---|
| The indent is in altered unmelted parent material. | unresolved | rejected |
| The indent lies in the fusion zone. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | weld cycle, altered parent nearby | weld cycle, altered parent nearby | pass (unchanged) |
| Location | **unknown** | altered unmelted parent | unresolved → fail |

**Why these senses matter**

- History · [thermal excursion](../../tables/entries/heat-affected-zone.md) — The joint history supports the presence of a heat-affected region.
- Location · [zone identification](../../tables/entries/heat-affected-zone.md) — The actual sample must lie in that region, outside the melt boundary.
- Context · [manufacturing process](../../tables/entries/material-object-artifact-tool-manufacturing-process.md) — A manufacturing process can affect regions beyond the material it directly deposits.

**Initial reading** · The zone is present. The sample’s membership is unresolved.

**Change one input** · A retained micrograph locates the indentation inside the melted and resolidified region.

**Region or orientation represented** · **unknown** → fusion zone. All other check inputs stay fixed.

**Revised reading** · This reading belongs to the fusion zone. It cannot directly describe the neighboring solid-state change.

Trace `joint-section-initial` (incomplete) → `joint-section-revised` (incomplete).

## Surface strip

**Can the roughness trace represent the strip along the rolling direction?**

The strip and sample have the same material lot and surface finish. The drawing requests a profile along the rolling direction. The technician ran the probe across the strip.

| Competing reading | Initially | After the change |
|---|---|---|
| The trace answers the directional request. | rejected | selected |
| The profile samples a different direction. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | same material lot, same finish | same material lot, same finish | pass (unchanged) |
| Location | across rolling | along rolling | fail → pass |

**Why these senses matter**

- History · [material](../../tables/entries/material-object-artifact-tool-manufacturing-process.md) — The material and processing record delimit what can be compared.
- Location · [profile direction](../../tables/entries/surface-roughness.md) — Profile direction can change a result on a textured surface.
- Context · [coupon orientation](../../tables/entries/build-direction.md) — Specimen orientation matters even when the manufacturing lot matches.

**Initial reading** · The finish matches, but the trace runs the wrong way.

**Change one input** · A repeat follows the recorded rolling axis on the same prepared area.

**Region or orientation represented** · across rolling → along rolling. All other check inputs stay fixed.

**Revised reading** · The repeat supplies the requested orientation for this location.

Trace `surface-strip-initial` (incomplete) → `surface-strip-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
