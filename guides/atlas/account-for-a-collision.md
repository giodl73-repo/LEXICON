# Where did the motion go?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `account-for-a-collision`

**For whom** · A physics tutor checking whether a description of a brief interaction could be right.

Draw a boundary around the bodies in the claim, choose positive direction and identify which external pushes matter. Compare the predicted motion with the appropriate balance for that boundary.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Setup | Conditions in the model | covers every item in | Conditions the argument needs | — |
| Balance | Motion or transfer reported | matches | Result required by the stated balance | — |

**Where to stop** · Conserving momentum does not guarantee conservation of kinetic energy. Spin, deformation or an unnoticed support can matter. State which idealizations the calculation uses.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can an internal transfer explain the gain in the two tank readings?](#reservoir-balance)

## Cart brake

**Can the recorded pulse bring the cart exactly to rest?**

A cart starts with six kilogram meters per second eastward. A rectangular net force of three newtons points west for two seconds. The report ends with the cart at rest.

| Competing reading | Initially | After the change |
|---|---|---|
| The pulse accounts for a stop. | selected | rejected |
| The reported final momentum conflicts with the pulse. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Setup | net force, full interval, east positive | net force, full interval, east positive | pass (unchanged) |
| Balance | at rest | at rest | pass → fail |

**Why these senses matter**

- Setup · [net force area](../../tables/entries/mechanical-impulse.md) — The signed area includes all forces over the stopping interval.
- Balance · [momentum jump](../../tables/entries/mechanical-impulse.md) — The initial six and the impulse of minus six cancel in consistent units.
- Context · [linear momentum](../../tables/entries/motion-measure.md) — Linear momentum includes the direction of motion.

**Initial reading** · The pulse removes all the eastward momentum.

**Change one input** · The last frame is relabeled moving east while the measured impulse and starting momentum remain unchanged.

**Motion or transfer reported** · at rest → moving east. All other check inputs stay fixed.

**Revised reading** · The amended ending cannot follow from that net pulse. Check the frame time and force record.

Trace `cart-brake-initial` (complete) → `cart-brake-revised` (incomplete).

## Equal carts

**Is the immediate stop predicted by the track model?**

The collision is head-on between equal masses. The second cart starts at rest. Outside impulses are negligible. The model specifies an elastic impact and reports exchanged velocities.

| Competing reading | Initially | After the change |
|---|---|---|
| The stop follows under these conditions. | selected | rejected |
| The equal-mass elastic argument is unavailable. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Setup | equal mass, second at rest, head on, elastic, isolated pair | equal mass, second at rest, head on, elastic, isolated pair | pass → fail |
| Balance | velocities exchanged | velocities exchanged | pass (unchanged) |

**Why these senses matter**

- Setup · [elastic condition](../../tables/entries/head-on-collision.md) — Each premise contributes to this special exchange result.
- Balance · [velocity exchange](../../tables/entries/head-on-collision.md) — The first cart receives the second cart’s initial zero velocity.
- Context · [kinetic energy](../../tables/entries/work-energy-power.md) — Kinetic energy distinguishes this model from one where the carts stick.

**Initial reading** · The specified impact transfers the moving cart’s velocity to its partner.

**Change one input** · The second cart is weighed again and found to have twice the moving cart’s mass.

**Conditions in the model** · equal mass, second at rest, head on, elastic, isolated pair → unequal mass, second at rest, head on, elastic, isolated pair. All other check inputs stay fixed.

**Revised reading** · The equal-mass exchange no longer applies. Recompute the final velocities before accepting the reported stop.

Trace `equal-carts-initial` (complete) → `equal-carts-revised` (incomplete).

## Spring pair

**Could the center of this pair start moving to the right?**

A spring releases two initially stationary carts in opposite directions on a track. The record includes both carts and the spring. Horizontal force from the track has not been measured. The report claims a rightward drift of the center.

| Competing reading | Initially | After the change |
|---|---|---|
| The available record rules out the reported drift under the stated model. | unresolved | selected |
| An outside influence could still account for it. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Setup | **unknown** | fixed membership, no external horizontal impulse | unresolved → pass |
| Balance | rightward drift | rightward drift | pass (unchanged) |

**Why these senses matter**

- Setup · [external resultant](../../tables/entries/center-of-mass-motion.md) — The isolation argument needs the complete system and an external impulse check.
- Balance · [center velocity](../../tables/entries/center-of-mass-motion.md) — A contradiction requires the reported center to acquire motion from rest despite verified isolation.
- Context · [conservation](../../tables/entries/stock-flow-balance.md) — Momentum conservation applies to the entire chosen system when net external impulse vanishes.

**Initial reading** · The motion report is available. The external interaction is unsettled.

**Change one input** · A separate horizontal impulse record rules out any net external contribution over the interval.

**Conditions in the model** · **unknown** → fixed membership, no external horizontal impulse. All other check inputs stay fixed.

**Revised reading** · A center initially at rest cannot acquire rightward momentum in the stated model. Recheck the tracking data.

Trace `spring-pair-initial` (incomplete) → `spring-pair-revised` (complete).

## Reservoir balance

**Can an internal transfer explain the gain in the two tank readings?**

A ledger encloses two tanks and their connecting pipe. There is no crossing of the outside boundary or change in pipe contents. One tank gains ten liters and the other loses ten liters.

| Competing reading | Initially | After the change |
|---|---|---|
| The readings are consistent with redistribution inside the boundary. | selected | rejected |
| The totals require an unrecorded change. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Setup | both tanks, pipe, no outside exchange | both tanks, pipe, no outside exchange | pass (unchanged) |
| Balance | zero net change | zero net change | pass → fail |

**Why these senses matter**

- Setup · [boundary](../../tables/entries/system-composition-dependency.md) — The system must contain both ends of the transfer with nothing entering or leaving.
- Balance · [balance](../../tables/entries/stock-flow-balance.md) — Equal gains and losses give a zero volume change for this fixed-density liquid.
- Context · [system membership](../../tables/entries/center-of-mass-motion.md) — Including every part prevents an internal handoff from being counted as new stock.

**Initial reading** · The records fit an internal transfer.

**Change one input** · A corrected gauge shows the receiving tank gained twelve liters against a loss of ten.

**Motion or transfer reported** · zero net change → net gain. All other check inputs stay fixed.

**Revised reading** · Two extra liters remain unexplained within this boundary.

Trace `reservoir-balance-initial` (complete) → `reservoir-balance-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
