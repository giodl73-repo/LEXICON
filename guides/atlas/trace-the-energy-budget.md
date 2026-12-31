# Which energy transfer may legitimately be counted here?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-the-energy-budget`

**For whom** · A reader checking a claim about energy saved, released or required.

Define the system and the operation being priced. Trace the pathway from the source to the claimed destination and check the conditions that make the transfer count toward the proposed budget.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Path | Transfer actually counted | matches | Transfer named by the claim | — |
| Assumptions | Conditions established | covers every item in | Conditions required for this accounting | — |

**Where to stop** · An energy balance can establish an upper or lower bound without predicting the actual rate, efficiency or number of operations. Mark any unmeasured pathways.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the reported storage output enter the building’s electricity budget?](#storage-credit)

## Descending cart

**Can the full drop in potential energy be assigned to the brake assembly?**

A descending cart begins and ends at rest. The model makes the brake the only dissipative element. It has no generator or other storage path.

| Competing reading | Initially | After the change |
|---|---|---|
| The brake receives the mechanical energy released by the drop. | selected | rejected |
| Some of the released energy remains in the moving cart. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Path | brake dissipation | brake dissipation | pass (unchanged) |
| Assumptions | rest to rest, no other path | rest to rest, no other path | pass → fail |

**Why these senses matter**

- Path · [dissipative destination](../../tables/entries/controlled-descent.md) — The energy goes to the brake in this model.
- Assumptions · [speed endpoints](../../tables/entries/controlled-descent.md) — The full release is available only with equal endpoint kinetic energies and no competing transfer.
- Context · [potential energy](../../tables/entries/work-energy-power.md) — The height change sets the gravitational budget for the cart and Earth.

**Initial reading** · Within this model the entire mechanical decrease reaches the brake.

**Change one input** · The cart now passes the lower marker faster than it passed the upper one.

**Conditions established** · rest to rest, no other path → faster finish, no other path. All other check inputs stay fixed.

**Revised reading** · Part of the release remains as kinetic energy. The brake receives less than the full drop.

Trace `descending-cart-initial` (complete) → `descending-cart-revised` (incomplete).

## Lamp credit

**Can a lighting calculation credit the old lamp for displacing heating?**

The room thermostat calls for heat. All lamp heat stays inside and the heater trims output by the same amount. The two lamps give equivalent illumination.

| Competing reading | Initially | After the change |
|---|---|---|
| The old lamp displaced useful heating in the test period. | selected | rejected |
| There was no heating load to displace. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Path | space heating | space heating | pass (unchanged) |
| Assumptions | active demand, indoor gain, control response | active demand, indoor gain, control response | pass → fail |

**Why these senses matter**

- Path · [heating displacement](../../tables/entries/heating-substitution.md) — The credited transfer must replace heat supplied by the room system.
- Assumptions · [heating coincidence](../../tables/entries/heating-substitution.md) — All three conditions tie an indoor gain to actual displacement.
- Context · [delivered energy](../../tables/entries/energy-service.md) — The comparison holds the lighting service fixed while assessing the second service.

**Initial reading** · A heating credit is justified for the stated period. Its purchase cost depends on the heater.

**Change one input** · The trial moves to a warm afternoon when the heater stays off throughout.

**Conditions established** · active demand, indoor gain, control response → indoor gain. All other check inputs stay fixed.

**Revised reading** · The gain remains indoors but displaces no heating. Remove that credit.

Trace `lamp-credit-initial` (complete) → `lamp-credit-revised` (incomplete).

## Reset counter

**Does the one-bit floor bound the device’s claimed step count?**

A toy machine operates against a fixed bath. Each counted step is described as an irreversible reset of an independent unbiased bit with symmetric states. The budget limits dissipated heat.

| Competing reading | Initially | After the change |
|---|---|---|
| The erasure floor supplies an upper bound on these steps. | selected | rejected |
| The counted action has no demonstrated one-bit loss. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Path | one bit reset | one bit reset | pass → fail |
| Assumptions | independent unbiased bit, fixed bath, symmetric states | independent unbiased bit, fixed bath, symmetric states | pass (unchanged) |

**Why these senses matter**

- Path · [logical erasure](../../tables/entries/landauer-erasure.md) — The bound is being charged to the logical loss at each step.
- Assumptions · [operation account](../../tables/entries/landauer-erasure.md) — Those conditions select the simple form of the floor.
- Context · [defining constant](../../tables/entries/physical-constant.md) — Boltzmann’s constant converts the temperature scale into the energy scale for this estimate.

**Initial reading** · The stated budget divided by the minimum heat per reset bounds this particular count.

**Change one input** · A corrected instruction description shows a reversible exchange of two bits at each counted step.

**Transfer actually counted** · one bit reset → reversible swap. All other check inputs stay fixed.

**Revised reading** · The asserted one-bit loss is gone. This floor alone does not bound the swap count.

Trace `reset-counter-initial` (complete) → `reset-counter-revised` (incomplete).

## Storage credit

**Does the reported storage output enter the building’s electricity budget?**

A shared battery sends power to a neighboring workshop. The accounting boundary is the library meter. The report credits the library for the entire discharge.

| Competing reading | Initially | After the change |
|---|---|---|
| The discharge counts as supply to the library. | rejected | selected |
| The report credits the wrong building. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Path | workshop supply | library supply | fail → pass |
| Assumptions | boundary specified, metered output | boundary specified, metered output | pass (unchanged) |

**Why these senses matter**

- Path · [flow](../../tables/entries/stock-flow-balance.md) — The flow destination determines which load received energy.
- Assumptions · [boundary](../../tables/entries/system-composition-dependency.md) — The comparison needs an explicit boundary and an observed transfer.
- Context · [indoor heat gain](../../tables/entries/heating-substitution.md) — Like lamp heat, an energy flow counts for the intended space only if it reaches it.

**Initial reading** · The library meter excludes the workshop flow.

**Change one input** · For a separate metered interval the switch directs the entire recorded discharge inside the library boundary.

**Transfer actually counted** · workshop supply → library supply. All other check inputs stay fixed.

**Revised reading** · The library can count that interval’s discharge. Charging energy is a separate entry.

Trace `storage-credit-initial` (incomplete) → `storage-credit-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
