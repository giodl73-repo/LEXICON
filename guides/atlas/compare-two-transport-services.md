# Would travelers experience the improvement in the timetable?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-two-transport-services`

**For whom** · A transport analyst checking service claims against observations along a route.

Match the direction, locations and periods covered by each series. Distinguish vehicles from people, schedules from realized trips and typical times from long delays. Compare the measure a traveler would actually encounter.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Journey | Unit represented in the observations | matches | Unit in the service claim | — |
| Window | Observations represented in the file | covers every item in | Observations required by the comparison | — |

**Where to stop** · Passing a record check supports the specific service description. A welfare or accessibility claim requires evidence about the travelers affected and their alternatives.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Tunnel count

**Can the corridor team compare vehicle density on the same segment before and after a schedule change?**

The file contains vehicles per kilometer on the specified lane and kilometer range during the earlier peak. After the change it contains only a point count. The team wants comparable density observations for both peaks.

| Competing reading | Initially | After the change |
|---|---|---|
| The file already documents a density change. | rejected | selected |
| A comparable after-period density is missing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Journey | vehicles per kilometer | vehicles per kilometer | pass (unchanged) |
| Window | before | before, after | fail → pass |

**Why these senses matter**

- Journey · [vehicle density](../../tables/entries/traffic-flow-density.md) — The available segment measurement uses the intended unit.
- Window · [traffic section](../../tables/entries/traffic-flow-density.md) — The second period needs a measurement over the same segment.
- Context · [speed](../../tables/entries/motion-measure.md) — Point flow could describe different densities at different speeds.

**Initial reading** · The earlier density is usable. The later point count cannot by itself establish a change.

**Change one input** · A matched segment record supplies vehicles per kilometer for the later peak over the same lane and length.

**Observations represented in the file** · before → before, after. All other check inputs stay fixed.

**Revised reading** · Compare the two observed densities. The schedule's causal effect is still open.

Trace `tunnel-count-initial` (incomplete) → `tunnel-count-revised` (complete).

## Morning bridge

**Can the report compare the 95th percentile for outbound morning trips?**

Both files contain trip times and documented percentile summaries. The first covers outbound mornings. The second combines both directions in that time band.

| Competing reading | Initially | After the change |
|---|---|---|
| Both summaries answer the outbound planning question. | rejected | selected |
| The mixed route can change the upper percentile. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Journey | both directions | outbound | fail → pass |
| Window | trip times, percentiles | trip times, percentiles | pass (unchanged) |

**Why these senses matter**

- Journey · [trip definition](../../tables/entries/travel-time-reliability.md) — Direction is part of the repeated trip definition.
- Window · [planning percentile](../../tables/entries/travel-time-reliability.md) — The file contains the distribution and selected planning measure.
- Context · [quantile](../../tables/entries/statistical-summary-interval.md) — A percentile depends on the population whose travel times were ranked.

**Initial reading** · The second percentile mixes two journey directions.

**Change one input** · The analyst filters to outbound mornings and recomputes the percentile from those trips alone.

**Unit represented in the observations** · both directions → outbound. All other check inputs stay fixed.

**Revised reading** · Compare the two outbound planning times for the stated departure band.

Trace `morning-bridge-initial` (incomplete) → `morning-bridge-revised` (complete).

## Midroute stop

**Does the record establish regular arrivals at the middle stop?**

Actual arrivals at the middle stop are logged for every departure in the early and late peaks. The project requires both periods for its regularity calculation.

| Competing reading | Initially | After the change |
|---|---|---|
| The records cover the stop and periods needed to assess regularity. | selected | rejected |
| A terminal-only log could omit bunching along the way. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Journey | middle stop arrivals | middle stop arrivals | pass → fail |
| Window | early peak, late peak | early peak, late peak | pass (unchanged) |

**Why these senses matter**

- Journey · [observed headway](../../tables/entries/transit-headway.md) — The measurement location must match the passenger question.
- Window · [vehicle bunching](../../tables/entries/transit-headway.md) — Clustering can differ between the two windows.
- Context · [schedule](../../tables/entries/temporal-organization.md) — Observed timing must be distinguished from scheduled departures.

**Initial reading** · The log supports a calculation of regularity at this stop across the two peaks.

**Change one input** · A metadata review shows that the timestamps were terminal departures assigned the route's middle-stop label.

**Unit represented in the observations** · middle stop arrivals → terminal departures. All other check inputs stay fixed.

**Revised reading** · The two periods are present, but terminal spacing cannot establish regular arrivals at the middle stop.

Trace `midroute-stop-initial` (complete) → `midroute-stop-revised` (incomplete).

## New feeder

**Do the reported totals establish an increase in completed journeys?**

The legacy service has linked journey totals. The redesigned service reports only feeder boardings and omits train records. The comparison requires both legs under one linking rule.

| Competing reading | Initially | After the change |
|---|---|---|
| The totals show more completed journeys. | rejected | rejected |
| The new figures use boardings and omit the second leg. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Journey | boardings | linked journeys | fail (unchanged) |
| Window | feeder | feeder, train | fail → pass |

**Why these senses matter**

- Journey · [linked passenger journey](../../tables/entries/transit-boardings.md) — The outcome is arrival at a destination through a connected journey.
- Window · [transfer leg](../../tables/entries/transit-boardings.md) — Both legs are necessary for the redesigned route.
- Context · [duplicate enumeration](../../tables/entries/census-coverage.md) — Repeated boarding by a traveler can inflate a journey count.

**Initial reading** · The new records use a different counting unit and cover only part of the route.

**Change one input** · The agency adds the train boarding totals without linking the two sources.

**Observations represented in the file** · feeder → feeder, train. All other check inputs stay fixed.

**Revised reading** · Both legs are represented. The agency still needs linked journeys to test the claimed increase.

Trace `new-feeder-initial` (incomplete) → `new-feeder-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
