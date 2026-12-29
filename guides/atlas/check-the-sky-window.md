# Could this observer have seen the event?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `check-the-sky-window`

**For whom** · A reader interpreting a prediction, schedule or report of a sighting.

Use the observer's location and the relevant clock. Map the required phases onto actual observing periods and check whether anything obstructed the view. A prediction for an entire region need not describe any one site.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Phases | Phases in the local observation log | covers every item in | Phases needed for the claim | — |
| Barriers | Restrictions recorded at the site | shares nothing with | Restrictions that block the test | — |

**Where to stop** · An open window establishes opportunity. A sighting needs a record, and a decision to recognize it can depend on a community or observatory rule.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Missed flash

**Can the observer rule out a flash during the middle of the visit?**

The timing forecast splits the visit into early, middle and late intervals. The camera recorded the first and last. Pointing and tracking were unobstructed whenever it ran.

| Competing reading | Initially | After the change |
|---|---|---|
| The visit covers the predicted middle interval. | rejected | selected |
| A recorder gap could hide the flash. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Phases | early, late | middle | fail → pass |
| Barriers | none found | pointing exclusion, tracking loss | pass (unchanged) |

**Why these senses matter**

- Phases · [science exposure](../../tables/entries/target-visibility.md) — The planned visit and the camera exposure have different boundaries.
- Barriers · [field of regard](../../tables/entries/target-visibility.md) — The platform could reach the target throughout the interval.
- Context · [frame timing](../../tables/entries/frame-coverage.md) — A target can be inside the survey's spatial frame during a lapse in time coverage.

**Initial reading** · The log leaves the predicted flash untested. A quiet first and last interval cannot fill that gap.

**Change one input** · A synchronized backup recorder supplies a continuous exposure through the middle interval.

**Phases in the local observation log** · early, late → early, middle, late. All other check inputs stay fixed.

**Revised reading** · The time gap is closed. Rejecting a flash of a specified brightness would still require a sensitivity check.

Trace `missed-flash-initial` (incomplete) → `missed-flash-revised` (complete).

## Summer night

**Can the observatory label this exposure as taken after evening astronomical twilight?**

The local log says the session starts at the end of civil twilight and finishes before the nautical limit. The observatory requires the period after the astronomical limit. Its glare log is clear.

| Competing reading | Initially | After the change |
|---|---|---|
| The exposure has the requested sky classification. | rejected | rejected |
| The record covers an earlier twilight phase. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Phases | after civil limit | after astronomical limit | fail (unchanged) |
| Barriers | none found | cloud obstruction, local glare | pass → fail |

**Why these senses matter**

- Phases · [astronomical twilight limit](../../tables/entries/twilight.md) — The astronomical threshold must actually have been crossed.
- Barriers · [twilight occurrence](../../tables/entries/twilight.md) — The observing brief separately excludes two site conditions.
- Context · [time interval](../../tables/entries/temporal-organization.md) — The session endpoint matters as much as its start when checking overlap.

**Initial reading** · The session ends too early for the requested classification even with a clear sky.

**Change one input** · A site note reveals floodlighting on the adjacent court during the exposure.

**Restrictions recorded at the site** · none found → local glare. All other check inputs stay fixed.

**Revised reading** · Two conditions now fail. Moving the camera away from the light alone would leave the timing problem.

Trace `summer-night-initial` (incomplete) → `summer-night-revised` (incomplete).

## Shadow track

**Does the field station archive contain a local view of totality?**

The station's exposure log overlaps the predicted total interval and a later partial phase. The archive requires a clear line of sight. Its weather summary records low cloud across totality.

| Competing reading | Initially | After the change |
|---|---|---|
| The station frames document the central phase. | rejected | selected |
| Cloud could have hidden the central phase despite the timing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Phases | totality, late partial | totality | pass (unchanged) |
| Barriers | low cloud | low cloud, blocked horizon | fail → pass |

**Why these senses matter**

- Phases · [local eclipse contact](../../tables/entries/eclipse-path.md) — Local contacts put the exposure inside the required phase.
- Barriers · [central eclipse path](../../tables/entries/eclipse-path.md) — Being inside the shadow path cannot remove a local obstruction.
- Context · [point](../../tables/entries/geometric-reference-structure.md) — The field station coordinates select the applicable path and contact times.

**Initial reading** · The timing fits, but the weather summary leaves the intended sightline blocked.

**Change one input** · The station's time-stamped sky camera shows the cloud had cleared before the central interval. The hourly summary covered a wider period.

**Restrictions recorded at the site** · low cloud → none found. All other check inputs stay fixed.

**Revised reading** · The archive meets the window and sightline requirements. Inspect the frames before assigning a content label to each exposure.

Trace `shadow-track-initial` (incomplete) → `shadow-track-revised` (complete).

## Western ridge

**Did the ridge observer have the opportunity required by the assembly's sighting rule?**

The assembly asks for an observation after local sunset and before moonset at the ridge. The log covers that interval. The initial sketch marks a clear western horizon.

| Competing reading | Initially | After the change |
|---|---|---|
| The observer had a qualifying opportunity. | selected | rejected |
| The ridge could have blocked the low crescent. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Phases | after sunset before moonset | after sunset before moonset | pass (unchanged) |
| Barriers | none found | western obstruction, unaccepted site | pass → fail |

**Why these senses matter**

- Phases · [crescent opportunity](../../tables/entries/crescent-attestation.md) — The local clock places the observation in the permitted interval.
- Barriers · [accepted horizon](../../tables/entries/crescent-attestation.md) — The assembly specifies this location and requires an open horizon.
- Context · [local observance decision](../../tables/entries/religious-calendar.md) — The assembly retains the decision about whether to recognize the report.

**Initial reading** · The sketch and time establish an opportunity under the stated rule. A witnessed report still has to be considered.

**Change one input** · A survey shows the drawing came from the upper terrace. The actual lower terrace lies behind a wall in the relevant direction.

**Restrictions recorded at the site** · none found → western obstruction. All other check inputs stay fixed.

**Revised reading** · The recorded location fails the visibility test. Seek a report from a site covered by the assembly's rule before drawing a calendar conclusion.

Trace `western-ridge-initial` (complete) → `western-ridge-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
