# Does this reading describe the vehicle under the advertised conditions?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `identify-the-vehicle-mode`

**For whom** · A fleet analyst comparing a driving observation with a technical claim.

Match the operating mode first. Trace the sound, motion or electricity to its source and check the measurements that distinguish it from the closest competing explanation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Mode | Operating state in the record | matches | State named by the explanation | — |
| Evidence | Source and measurement evidence | covers every item in | Checks needed for this attribution | — |

**Where to stop** · A result for one vehicle, speed and operating state has a limited range. A vehicle label uses defined tests that may differ from an individual journey.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the utility credit the stated output as energy delivered during the winter test?](#plant-meter)

## Depot tone

**Can this reversing tone be attributed to the exterior alert?**

The van reverses at the documented low speed. A microphone records the expected pattern. The synchronized emitter log is unavailable.

| Competing reading | Initially | After the change |
|---|---|---|
| The recording contains the designed alert. | unresolved | selected |
| The suspected tone came from another source. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Mode | low-speed reverse | low-speed reverse | pass (unchanged) |
| Evidence | **unknown** | pattern match, emitter active | unresolved → pass |

**Why these senses matter**

- Mode · [low speed state](../../tables/entries/electric-vehicle-sound.md) — The example specification enables this alert during slow reversing.
- Evidence · [sound attribution](../../tables/entries/electric-vehicle-sound.md) — An acoustic resemblance alone does not identify the active source.
- Context · [sound source](../../tables/entries/sound-audition.md) — The source of a sound must be distinguished from its propagation to the observer.

**Initial reading** · The operating mode fits. The attribution remains open.

**Change one input** · A synchronized emitter recording reproduces the distinctive pattern at the same instant.

**Source and measurement evidence** · **unknown** → pattern match, emitter active. All other check inputs stay fixed.

**Revised reading** · The trace supports an alert contribution. Other sounds may coexist.

Trace `depot-tone-initial` (incomplete) → `depot-tone-revised` (complete).

## Brake meter

**Did this test return energy to the battery?**

The test report identifies generator operation. A time-aligned battery meter records positive net inflow during the run. Both meters use a common sign convention.

| Competing reading | Initially | After the change |
|---|---|---|
| The test demonstrates recovery into storage. | selected | rejected |
| The generator operated without net battery recovery. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Mode | generator | generator | pass (unchanged) |
| Evidence | battery inflow, aligned interval | battery inflow, aligned interval | pass → fail |

**Why these senses matter**

- Mode · [generator mode](../../tables/entries/regenerative-braking.md) — The drive must be supplying electrical output during this interval.
- Evidence · [recovered energy](../../tables/entries/regenerative-braking.md) — The claim concerns the battery boundary and the same deceleration window.
- Context · [charge energy](../../tables/entries/storage-round-trip-efficiency.md) — Charge energy enters the storage device, downstream of other electrical loads.

**Initial reading** · The drive state and pack measurement support actual recovery.

**Change one input** · The corrected battery channel shows that other loads absorbed all generator output in that interval.

**Source and measurement evidence** · battery inflow, aligned interval → aligned interval, zero net flow. All other check inputs stay fixed.

**Revised reading** · The generator did work, but no net energy reached storage in this record.

Trace `brake-meter-initial` (complete) → `brake-meter-revised` (incomplete).

## Route comparison

**Can the fleet compare the depot’s wall figure with this run?**

Both reports cover the same standard route and distance. The depot measures electricity to restore the starting charge. The run report uses battery discharge.

| Competing reading | Initially | After the change |
|---|---|---|
| Both numbers use the same recharge convention. | rejected | selected |
| The run uses a different energy boundary. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Mode | standard route | standard route | pass (unchanged) |
| Evidence | trip distance, pack discharge | trip distance, wall recharge, restored charge | fail → pass |

**Why these senses matter**

- Mode · [driving cycle](../../tables/entries/vehicle-energy-intensity.md) — Conditions and distance must be aligned before comparing rates.
- Evidence · [charge boundary](../../tables/entries/vehicle-energy-intensity.md) — Wall measurements must include the charge needed to return to the initial state.
- Context · [energy intensity](../../tables/entries/energy-service.md) — An energy intensity is meaningful only for a stated service and boundary.

**Initial reading** · The route matches while the energy figures refer to different parts of the vehicle system.

**Change one input** · The operator supplies a recharge-meter log restoring the same initial state for the run.

**Source and measurement evidence** · trip distance, pack discharge → trip distance, wall recharge, restored charge. All other check inputs stay fixed.

**Revised reading** · The two reports now address the same consumption measure.

Trace `route-comparison-initial` (incomplete) → `route-comparison-revised` (complete).

## Plant meter

**Can the utility credit the stated output as energy delivered during the winter test?**

The plant runs during the specified winter window. The log provides generator output and a grid meter reading after on-site loads. The report uses the grid reading.

| Competing reading | Initially | After the change |
|---|---|---|
| The record supports the delivered energy claim. | selected | rejected |
| The report counts production before internal use. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Mode | winter test | winter test | pass (unchanged) |
| Evidence | grid meter, site use excluded | grid meter, site use excluded | pass → fail |

**Why these senses matter**

- Mode · [availability window](../../tables/entries/seasonal-generating-capacity.md) — The availability window must match the period of the utility claim.
- Evidence · [delivered energy](../../tables/entries/energy-service.md) — Delivered energy is measured after the plant’s own use at this boundary.
- Context · [charge boundary](../../tables/entries/vehicle-energy-intensity.md) — As in a vehicle recharge, moving a meter can change which losses are included.

**Initial reading** · The stated interval and meter support the delivery figure.

**Change one input** · A corrected footnote reveals that the quoted value comes from generator terminals alone.

**Source and measurement evidence** · grid meter, site use excluded → generator meter. All other check inputs stay fixed.

**Revised reading** · That value precedes site consumption. Use the grid reading to support a delivered total.

Trace `plant-meter-initial` (complete) → `plant-meter-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
