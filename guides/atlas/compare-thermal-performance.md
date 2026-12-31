# Which part of the thermal system did the test measure?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-thermal-performance`

**For whom** · A building analyst checking a proposed comparison of two designs.

Define the area, material or flowing stream under test. Identify the interval and boundary temperatures that make the chosen measure comparable, then verify which paths or capacities the calculation includes.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Boundary | Test object actually represented | matches | Object named in the claim | — |
| Basis | Quantities included | covers every item in | Quantities the chosen measure requires | — |

**Where to stop** · A component test leaves room for installation effects and changing weather. A short trial can describe response time without settling annual energy use.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does this heat-loss summary include both parts of the window?](#window-loss)

## Whole panel

**Is this a valid parallel-path estimate for the full teaching panel?**

The worksheet covers both insulation and framing under one temperature difference. It uses their area shares to average the two resistance values directly.

| Competing reading | Initially | After the change |
|---|---|---|
| The sheet implements the parallel-path balance. | rejected | selected |
| The sheet averages the wrong quantity. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | full panel | full panel | pass (unchanged) |
| Basis | area fractions, resistances | area fractions, transmittances | fail → pass |

**Why these senses matter**

- Boundary · [assembly extent](../../tables/entries/thermal-bridge.md) — The claim covers both paths under a common temperature difference.
- Basis · [parallel conductance](../../tables/entries/thermal-bridge.md) — Parallel paths share a driving difference and their heat rates add.
- Context · [conductive heat rate](../../tables/entries/conductive-heat-flux.md) — The total conductive rate combines contributions from each part of the panel.

**Initial reading** · The area coverage is correct but a direct resistance average misses the high-flow path.

**Change one input** · The worksheet now weights reciprocal resistances and inverts their sum.

**Quantities included** · area fractions, resistances → area fractions, transmittances. All other check inputs stay fixed.

**Revised reading** · This gives the effective panel resistance under the stated approximation.

Trace `whole-panel-initial` (incomplete) → `whole-panel-revised` (complete).

## Evening curve

**Does the monitoring record establish that the room resets overnight?**

The room with an exposed slab peaks later than its matched neighbor. The project requires an overnight return to the preceding morning’s baseline. The export ends at sunset.

| Competing reading | Initially | After the change |
|---|---|---|
| The daily record verifies the reset. | rejected | selected |
| The data establish only an afternoon delay. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | room cycle | room cycle | pass (unchanged) |
| Basis | afternoon peak | afternoon peak, next morning baseline restored | fail → pass |

**Why these senses matter**

- Boundary · [peak lag](../../tables/entries/building-thermal-mass.md) — The claim concerns the room response over successive heating cycles.
- Basis · [cycle reset](../../tables/entries/building-thermal-mass.md) — Storage must discharge sufficiently to restore the comparison baseline.
- Context · [rebound load](../../tables/entries/load-shifting.md) — A later load can offset an apparent improvement at the original peak.

**Initial reading** · The later maximum is visible, but the record stops too early to verify a reset.

**Change one input** · A full overnight record shows the room returning to its initial morning temperature.

**Quantities included** · afternoon peak → afternoon peak, next morning baseline restored. All other check inputs stay fixed.

**Revised reading** · The measured room temperature resets on this cycle. The slab’s internal temperature distribution remains unknown.

Trace `evening-curve-initial` (incomplete) → `evening-curve-revised` (complete).

## Exchange bench

**Can this bench report support an effectiveness calculation?**

The steady single-phase test measures both streams and the actual heat transfer. The inlet temperatures differ by ten kelvin. The file lists only the hot stream’s heat capacity rate.

| Competing reading | Initially | After the change |
|---|---|---|
| The file establishes the reference maximum. | rejected | selected |
| One stream’s capacity is missing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | two-stream exchanger | two-stream exchanger | pass (unchanged) |
| Basis | hot rate, inlet difference | hot rate, cold rate, inlet difference | fail → pass |

**Why these senses matter**

- Boundary · [stream identity](../../tables/entries/heat-exchanger-effectiveness.md) — The maximum depends on what can move from the hot to the cold stream.
- Basis · [maximum transfer](../../tables/entries/heat-exchanger-effectiveness.md) — The smaller rate cannot be identified from the hot side alone.
- Context · [specific heat capacity](../../tables/entries/thermal-quantity.md) — Specific heat must be combined with mass flow rate to obtain a capacity rate.

**Initial reading** · The inlet difference is available, but the limiting stream is unknown.

**Change one input** · The technician adds the cold stream rate of two kilowatts per kelvin alongside the hot rate of five.

**Quantities included** · hot rate, inlet difference → hot rate, cold rate, inlet difference. All other check inputs stay fixed.

**Revised reading** · The twenty-kilowatt maximum can now serve as the denominator.

Trace `exchange-bench-initial` (incomplete) → `exchange-bench-revised` (complete).

## Window loss

**Does this heat-loss summary include both parts of the window?**

The report calls its result whole-window heat loss. The drawings define a boundary around glass and frame. The calculation uses glass area only.

| Competing reading | Initially | After the change |
|---|---|---|
| The number covers the stated assembly. | rejected | selected |
| The heat path through the frame is absent. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | glass and frame | glass and frame | pass (unchanged) |
| Basis | glass | glass, frame | fail → pass |

**Why these senses matter**

- Boundary · [building energy boundary](../../tables/entries/building-energy-intensity.md) — The accounting boundary is the complete opening.
- Basis · [heat transfer](../../tables/entries/thermal-quantity.md) — Both solid paths contribute to heat transfer through the specified assembly.
- Context · [assembly extent](../../tables/entries/thermal-bridge.md) — The area of an assembly determines which bridge paths must be checked.

**Initial reading** · The boundary in the drawing includes more than the worksheet includes.

**Change one input** · The analyst adds the measured frame contribution under the same temperature difference.

**Quantities included** · glass → glass, frame. All other check inputs stay fixed.

**Revised reading** · Both paths now enter this assembly estimate.

Trace `window-loss-initial` (incomplete) → `window-loss-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
