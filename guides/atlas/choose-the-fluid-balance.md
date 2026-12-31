# Which quantity balances in this fluid problem?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `choose-the-fluid-balance`

**For whom** · A student checking a calculation that uses a water level, floating body or narrowing pipe.

Pick the reference surface or section. Check that the proposed balance applies to this fluid at this time. Compare a simple change of depth, displaced volume or area with the predicted response.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Conditions | Conditions in the problem | covers every item in | Assumptions needed for the balance | — |
| Response | Reported response to the change | matches | Expected response from the balance | — |

**Where to stop** · Flowing systems can require a dynamic pressure model. A steady-flow identity alone leaves friction losses and required pump power open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Will a doubled level double the stored volume?](#tank-inventory)

## Open tank

**Should the pressure difference double when the water column doubles?**

A gauge reads from the same bottom point in an open tank. The water is still and its density is unchanged. The surface-to-gauge depth doubles. The pressure difference also doubles.

| Competing reading | Initially | After the change |
|---|---|---|
| The gauge response follows hydrostatics. | selected | rejected |
| The reported change is inconsistent with a doubled head. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Conditions | same surface reference, still water, same density | same surface reference, still water, same density | pass (unchanged) |
| Response | doubled | doubled | pass → fail |

**Why these senses matter**

- Conditions · [surface pressure](../../tables/entries/hydrostatic-head.md) — The measured excess must refer to the surface in both readings.
- Response · [pressure excess](../../tables/entries/hydrostatic-head.md) — Pressure in excess of the surface value is proportional to depth.
- Context · [pressure](../../tables/entries/matter-load-measure.md) — Pressure is force per unit area even when the tank widens near the top.

**Initial reading** · The gauge difference should and does double under the stated assumptions.

**Change one input** · The recorded gauge difference is corrected to the same value at both levels.

**Reported response to the change** · doubled → unchanged. All other check inputs stay fixed.

**Revised reading** · That cannot follow from this hydrostatic model. Inspect the reference and the location of the sensing port.

Trace `open-tank-initial` (complete) → `open-tank-revised` (incomplete).

## Floating box

**Does the model box displace enough additional water?**

A box floats freely in still water. A load equal to the weight of half a liter of water is added. The box reaches a new equilibrium without flooding.

| Competing reading | Initially | After the change |
|---|---|---|
| The additional displacement supports the load. | rejected | selected |
| The recorded displacement is too small to balance it alone. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Conditions | free float, same water, no flooding | free float, same water, no flooding | pass (unchanged) |
| Response | quarter liter | half liter | fail → pass |

**Why these senses matter**

- Conditions · [floating equilibrium](../../tables/entries/fluid-displacement.md) — The added weight must be supported entirely by additional buoyancy.
- Response · [immersed extent](../../tables/entries/fluid-displacement.md) — A half-liter equivalent load requires a half-liter increase in the same water.
- Context · [weight](../../tables/entries/matter-load-measure.md) — Weight supplies the downward force in the balance.

**Initial reading** · A quarter liter supplies only half of the required extra buoyancy.

**Change one input** · Re-reading the displacement scale gives an increase of half a liter.

**Reported response to the change** · quarter liter → half liter. All other check inputs stay fixed.

**Revised reading** · The additional buoyancy now balances the added load.

Trace `floating-box-initial` (incomplete) → `floating-box-revised` (complete).

## Narrow section

**Does the speed ratio fit a pipe of half the original diameter?**

A circular full pipe carries steady incompressible flow without branches. The diameter at the second station is half the first. The speed log has no second-station entry.

| Competing reading | Initially | After the change |
|---|---|---|
| The mean speed rises fourfold. | unresolved | rejected |
| The reported ratio violates continuity under the given assumptions. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Conditions | steady, incompressible, no branch | steady, incompressible, no branch | pass (unchanged) |
| Response | **unknown** | fourfold | unresolved → fail |

**Why these senses matter**

- Conditions · [continuity conditions](../../tables/entries/continuity-flow.md) — These assumptions make volume flux the same at both sections.
- Response · [mean normal speed](../../tables/entries/continuity-flow.md) — A quarter of the first area requires four times the mean speed.
- Context · [flow](../../tables/entries/stock-flow-balance.md) — Flow describes the amount crossing a section per unit time.

**Initial reading** · The required ratio is four. The recorded response remains unknown.

**Change one input** · The missing meter log shows only a doubled mean speed.

**Reported response to the change** · **unknown** → twofold. All other check inputs stay fixed.

**Revised reading** · The reported pair of speeds and diameters cannot describe the stated flow. Check both meters and the possibility of a branch.

Trace `narrow-section-initial` (incomplete) → `narrow-section-revised` (incomplete).

## Tank inventory

**Will a doubled level double the stored volume?**

A tank has vertical walls and a flat floor. Its initial water depth is positive and measured from the floor. The measured height doubles and the inventory report doubles the volume.

| Competing reading | Initially | After the change |
|---|---|---|
| The volume change follows the tank geometry. | selected | rejected |
| The inventory uses an unsupported scaling. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Conditions | constant section, floor datum | constant section, floor datum | pass → fail |
| Response | doubled | doubled | pass (unchanged) |

**Why these senses matter**

- Conditions · [stock](../../tables/entries/stock-flow-balance.md) — Equal height increments add equal volume only under this stated geometry and origin.
- Response · [volume](../../tables/entries/geometric-measure.md) — Volume in this tank is its constant footprint area times the depth.
- Context · [vertical head](../../tables/entries/hydrostatic-head.md) — The depth above a sensor may differ from the depth above the tank floor.

**Initial reading** · The report follows the geometry of the straight-sided tank.

**Change one input** · The drawing is corrected to a tank whose cross-section increases steadily with height.

**Conditions in the problem** · constant section, floor datum → widening section, floor datum. All other check inputs stay fixed.

**Revised reading** · For this shape the upper equal-height slice holds more than the lower one. The doubled volume is too small.

Trace `tank-inventory-initial` (complete) → `tank-inventory-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
