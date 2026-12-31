# What determines how long the change takes?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `choose-the-transport-model`

**For whom** · A reader checking a prediction about moving particles or a changing phase.

Identify the physical regime and the variables actually held constant. Vary one scale at a time and compare the observed response with the model’s prediction.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Regime | Conditions verified | covers every item in | Conditions needed for this model | — |
| Change | Response recorded | matches | Response predicted in this regime | — |

**Where to stop** · An equilibrium relation can identify an endpoint without supplying a time to reach it. A scaling rule can fail outside the range used to derive it.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does doubling the energy input double the free expansion in this model?](#daily-heating)

## Grain doubling

**Is a fourfold speed increase plausible when diameter doubles?**

Two dense spheres of the same material settle in the same liquid. Their diameters differ by a factor of two. Both are in the low-Reynolds-number continuum regime at terminal speed.

| Competing reading | Initially | After the change |
|---|---|---|
| The speed comparison follows the Stokes scaling. | selected | rejected |
| The reported factor disagrees with that scaling. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Regime | same material, same liquid, low Reynolds, terminal | same material, same liquid, low Reynolds, terminal | pass (unchanged) |
| Change | fourfold | fourfold | pass → fail |

**Why these senses matter**

- Regime · [terminal balance](../../tables/entries/particle-settling.md) — These conditions hold the density and viscosity terms fixed and justify the drag approximation.
- Change · [particle scale](../../tables/entries/particle-settling.md) — The speed varies with the square of diameter under these conditions.
- Context · [mass density](../../tables/entries/matter-load-measure.md) — Density contrast supplies the driving weight per volume after buoyancy.

**Initial reading** · Doubling diameter gives the fourfold speed ratio in this approximation.

**Change one input** · A calibrated trial instead reports a speed ratio of two at the same diameter ratio.

**Response recorded** · fourfold → twofold. All other check inputs stay fixed.

**Revised reading** · The result disagrees with the proposed regime. Recheck size, currents and the assumptions behind the drag law.

Trace `grain-doubling-initial` (complete) → `grain-doubling-revised` (incomplete).

## Widening cloud

**Does this cloud widen like free diffusion?**

A one-axis simulation has constant diffusivity and no drift or boundaries. The analyst compares root mean square displacements after one second and four seconds.

| Competing reading | Initially | After the change |
|---|---|---|
| The measured ratio agrees with free diffusion. | rejected | selected |
| The ratio instead follows linear growth over this interval. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Regime | constant diffusivity, unbounded, no drift | constant diffusivity, unbounded, no drift | pass (unchanged) |
| Change | fourfold | twofold | fail → pass |

**Why these senses matter**

- Regime · [diffusivity](../../tables/entries/diffusion-scale.md) — The simple square-root rule needs a stable, unconstrained model for this comparison.
- Change · [diffusion distance](../../tables/entries/diffusion-scale.md) — The square root of four is two.
- Context · [displacement](../../tables/entries/motion-measure.md) — Displacement is measured relative to the starting point along one axis.

**Initial reading** · A fourfold change is too large for the specified diffusion model.

**Change one input** · The analyst corrects a column label. Four was the ratio of mean squares and two the ratio of their square roots.

**Response recorded** · fourfold → twofold. All other check inputs stay fixed.

**Revised reading** · The revised width ratio agrees with the model.

Trace `widening-cloud-initial` (incomplete) → `widening-cloud-revised` (complete).

## Vapor plateau

**Should the vapor return to its earlier pressure in this model?**

A simulation removes a small amount of pure vapor. Liquid remains. The vessel returns to its starting temperature and equilibrates. The displayed pressure returns to its original value.

| Competing reading | Initially | After the change |
|---|---|---|
| The display follows the saturation model. | selected | rejected |
| The display conflicts with that equilibrium prediction. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Regime | pure substance, liquid remains, same temperature, equilibrium | pure substance, liquid remains, same temperature, equilibrium | pass (unchanged) |
| Change | original pressure | original pressure | pass → fail |

**Why these senses matter**

- Regime · [liquid reserve](../../tables/entries/equilibrium-vapor-pressure.md) — Liquid present at a fixed temperature supplies the equilibrium condition.
- Change · [saturation pressure](../../tables/entries/equilibrium-vapor-pressure.md) — The same pure substance at that temperature has the same saturation pressure.
- Context · [process path](../../tables/entries/thermodynamic-system-state-phase.md) — The liquid and vapor are two phases of the same substance.

**Initial reading** · The restored pressure agrees with the model.

**Change one input** · The saved output instead shows a persistently lower final pressure after the specified return to equilibrium.

**Response recorded** · original pressure → lower pressure. All other check inputs stay fixed.

**Revised reading** · This conflicts with the premises. Check temperature, remaining liquid and whether the output is final.

Trace `vapor-plateau-initial` (complete) → `vapor-plateau-revised` (incomplete).

## Daily heating

**Does doubling the energy input double the free expansion in this model?**

A rod is heated uniformly without loss. Its heat capacity and linear expansion coefficient remain constant and it is free to extend. The reported length increase doubles when the supplied heat doubles.

| Competing reading | Initially | After the change |
|---|---|---|
| The length change follows the linear model. | selected | rejected |
| The change disagrees with one of the proportional steps. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Regime | constant capacity, no loss, uniform temperature | constant capacity, no loss, uniform temperature | pass (unchanged) |
| Change | doubled | doubled | pass → fail |

**Why these senses matter**

- Regime · [heat capacity](../../tables/entries/thermal-quantity.md) — At fixed heat capacity, doubling the net input doubles the temperature rise.
- Change · [free thermal movement](../../tables/entries/thermal-expansion.md) — For fixed length and expansion coefficient, free extension scales with temperature rise.
- Context · [diffusion distance](../../tables/entries/diffusion-scale.md) — Diffusion distance gives a different example. It varies with the square root of time under the stated diffusion model.

**Initial reading** · Both steps predict a doubled extension within this range.

**Change one input** · The revised report shows the same extension after twice the input.

**Response recorded** · doubled → unchanged. All other check inputs stay fixed.

**Revised reading** · The data violate the proposed scaling. Check for a restraint or an incorrect heat balance.

Trace `daily-heating-initial` (complete) → `daily-heating-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
