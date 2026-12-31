# Will a building comparison survive a change of scale?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-building-performance`

**For whom** · A design reviewer comparing a component test, a drawing and an occupied building.

Locate the boundary of the measurement. Check area, exposure, operating state and time of observation before translating a result to another room, wall or building. Keep direct observations separate from modeled values.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Scale | Boundary or scale in the record | matches | Boundary or scale in the question | — |
| Conditions | Matched features of the comparison | covers every item in | Features needed for the proposed interpretation | — |

**Where to stop** · These checks concern the stated comparison. Comfort, suitability and code compliance need their own evidence and an applicable standard.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Annex meter

**Is the reported annual intensity comparable with the main building's earlier year?**

Both years use site electricity and the same twelve-month window. The new report divides the main meter by the combined main and annex area. The original denominator covered the main building alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The figures support a direct main-building comparison. | rejected | selected |
| The new floor area extends beyond the meter. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scale | main and annex | main building | fail → pass |
| Conditions | annual, site | annual, site | pass (unchanged) |

**Why these senses matter**

- Scale · [floor area convention](../../tables/entries/building-energy-intensity.md) — The denominator must follow the area represented by the unchanged meter.
- Conditions · [annual building use](../../tables/entries/building-energy-intensity.md) — The reporting period and energy basis already match.
- Context · [area](../../tables/entries/geometric-measure.md) — Area is the size measure used to normalize consumption.

**Initial reading** · The apparent improvement could be produced solely by adding unmetered floor space.

**Change one input** · The analyst recomputes the rate with the original main-building area.

**Boundary or scale in the record** · main and annex → main building. All other check inputs stay fixed.

**Revised reading** · The two annual site intensities now share a boundary. Changes in building use still matter for interpretation.

Trace `annex-meter-initial` (incomplete) → `annex-meter-revised` (complete).

## Studio exchange

**Does the file support an ordinary-use exchange comparison for both studios?**

The reports use the same enclosed volumes and nominal schedules. One value comes from an imposed-pressure test. The other comes from a normal-use log. The comparison needs matching occupancy and weather records.

| Competing reading | Initially | After the change |
|---|---|---|
| Both values represent exchange during use. | rejected | rejected |
| One value describes an envelope test under different conditions. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scale | pressure test | ordinary use | fail (unchanged) |
| Conditions | occupancy | occupancy, weather | fail → pass |

**Why these senses matter**

- Scale · [test pressure](../../tables/entries/air-leakage-ventilation.md) — The test driving force differs from the intended condition.
- Conditions · [natural infiltration](../../tables/entries/air-leakage-ventilation.md) — Weather can affect ordinary exchange through the envelope.
- Context · [boundary](../../tables/entries/system-composition-dependency.md) — The two enclosed volumes use the same boundary rule.

**Initial reading** · The test condition differs and the weather comparison is missing.

**Change one input** · Matched weather records become available for both dates. The pressure-test value is unchanged.

**Matched features of the comparison** · occupancy → occupancy, weather. All other check inputs stay fixed.

**Revised reading** · The weather comparison is now possible. An ordinary-use rate for the first studio is still missing.

Trace `studio-exchange-initial` (incomplete) → `studio-exchange-revised` (incomplete).

## Two panels

**Do the panel measurements support comparison of mean heat flux?**

Both panels were initially reported in watts per square meter with matching temperature differences and steady conditions. The panel areas differ.

| Competing reading | Initially | After the change |
|---|---|---|
| Both figures support comparison on an area basis. | selected | rejected |
| One panel may report total watts. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scale | per area | per area | pass → fail |
| Conditions | temperature difference, steady state | temperature difference, steady state | pass (unchanged) |

**Why these senses matter**

- Scale · [conductive heat flux](../../tables/entries/conductive-heat-flux.md) — The requested quantity is heat rate per surface area.
- Conditions · [thermal gradient](../../tables/entries/conductive-heat-flux.md) — The review specifies comparable thermal conditions.
- Context · [heat transfer](../../tables/entries/thermal-quantity.md) — Energy crossing the panels is the transfer being compared.

**Initial reading** · With those labels, the measurements support a flux comparison under the stated conditions.

**Change one input** · The second instrument log shows watts across the whole panel. The copied area suffix came from the first report.

**Boundary or scale in the record** · per area → total rate. All other check inputs stay fixed.

**Revised reading** · Divide the second rate by its own panel area before comparing fluxes.

Trace `two-panels-initial` (complete) → `two-panels-revised` (incomplete).

## Reading room

**Does the daylight study cover both rows of desks during the requested hours?**

The study maps the full room at desk height. It includes a noon view and glare assessment but omits the morning and afternoon periods named in the brief.

| Competing reading | Initially | After the change |
|---|---|---|
| The study covers the stated task locations and hours. | rejected | selected |
| The temporal sample is incomplete. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scale | desk plane | desk plane | pass (unchanged) |
| Conditions | noon | morning, noon, afternoon | fail → pass |

**Why these senses matter**

- Scale · [task illumination](../../tables/entries/architectural-daylighting.md) — The measurement surface matches the reading task across both rows.
- Conditions · [occupied daylight period](../../tables/entries/architectural-daylighting.md) — Coverage of occupied times is separate from spatial coverage.
- Context · [architectural model](../../tables/entries/architectural-representation.md) — The design model represents the room but each rendering represents particular conditions.

**Initial reading** · The spatial scope fits. A noon view leaves both other periods open.

**Change one input** · The design team supplies equivalent morning and afternoon maps with the same desk locations and view directions.

**Matched features of the comparison** · noon → morning, noon, afternoon. All other check inputs stay fixed.

**Revised reading** · The study now covers the three requested times. Actual comfort and all-season performance remain untested.

Trace `reading-room-initial` (incomplete) → `reading-room-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
