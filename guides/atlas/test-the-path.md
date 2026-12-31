# Which connection does the map actually allow?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-the-path`

**For whom** · A librarian checking the area served by a mobile branch.

Name the geometric or network relation in the claim. Look for a barrier that prevents that relation under the stated model. A close point can remain unreachable and a crossing may offer no turn.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Relation | Relation computed | matches | Relation requested | — |
| Blocks | Mapped conditions | shares nothing with | Conditions excluding the connection | — |

**Where to stop** · The model uses the supplied links and restrictions. It gives no independent evidence of current conditions or safe passage.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the gallery use the booked booth for a remote talk?](#shared-booth)

## Orchard strip

**Does the school map identify a strip on both sides of the orchard fence?**

The map selects points within the agreed radius of the orchard polygon, including every interior point. Its mask keeps both sides. The project asks for the fence strip.

| Competing reading | Initially | After the change |
|---|---|---|
| The output represents the requested strip. | rejected | selected |
| Interior points far from the fence can remain. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | whole polygon | boundary line | fail → pass |
| Blocks | both sides | inside removed, outside removed | pass (unchanged) |

**Why these senses matter**

- Relation · [buffer source](../../tables/entries/distance-buffer.md) — The origin for distance must be the fence.
- Blocks · [buffer exclusion](../../tables/entries/distance-buffer.md) — The brief includes both sides.
- Context · [proximity](../../tables/entries/spatial-operating-context.md) — Proximity depends on which object supplies the reference.

**Initial reading** · The mask fits. The source geometry includes the entire orchard.

**Change one input** · The analyst repeats the same distance and mask on the fence line.

**Relation computed** · whole polygon → boundary line. All other check inputs stay fixed.

**Revised reading** · The resulting strip now follows the fence on both sides.

Trace `orchard-strip-initial` (incomplete) → `orchard-strip-revised` (complete).

## Turn at mill

**Does the model allow a turn from Mill Street onto Dock Road?**

The street model joins Mill and Dock at a shared node and permits every turn absent from its restriction list. The list shows through traffic and no ban on this turn.

| Competing reading | Initially | After the change |
|---|---|---|
| The model allows the turn. | selected | rejected |
| An explicit turn ban excludes it. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | shared node | shared node | pass (unchanged) |
| Blocks | through traffic | turn ban | pass → fail |

**Why these senses matter**

- Relation · [junction node](../../tables/entries/network-junction.md) — The movement requires a connection between the streets.
- Blocks · [movement restriction](../../tables/entries/network-junction.md) — Through movement and turning can have separate permissions.
- Context · [interface](../../tables/entries/system-composition-dependency.md) — An interface can connect components while limiting the exchanges between them.

**Initial reading** · The node exists and the supplied list permits the modeled turn.

**Change one input** · A corrected restriction table bans this specific turn for the modeled vehicle.

**Mapped conditions** · through traffic → through traffic, turn ban. All other check inputs stay fixed.

**Revised reading** · The junction remains connected. The vehicle cannot make the requested turn in this model.

Trace `turn-at-mill-initial` (complete) → `turn-at-mill-revised` (incomplete).

## Book van

**Can the library van use the direct link to return from the school?**

The available route is modeled from depot to school. Its segment table marks the reverse movement closed. A request asks for the school-to-depot link.

| Competing reading | Initially | After the change |
|---|---|---|
| The modeled route supports the direct return. | rejected | rejected |
| A restriction prevents that conclusion. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | outward | return | fail → pass |
| Blocks | reverse closed | reverse closed | fail (unchanged) |

**Why these senses matter**

- Relation · [trip direction](../../tables/entries/network-direction.md) — The ordered pair changes when the van goes back.
- Blocks · [reverse permission](../../tables/entries/network-direction.md) — A reverse restriction rules out the link even if a route query reverses the endpoints.
- Context · [travel impedance](../../tables/entries/spatial-catchment.md) — Travel impedance can differ between directions.

**Initial reading** · The query runs outward and the reverse edge is closed.

**Change one input** · A second query runs from school to depot under the same restrictions.

**Relation computed** · outward → return. All other check inputs stay fixed.

**Revised reading** · The direction is correct now. The closed edge still prevents the direct return.

Trace `book-van-initial` (incomplete) → `book-van-revised` (incomplete).

## Shared booth

**Can the gallery use the booked booth for a remote talk?**

The gallery has a reservation for the booth. The talk depends on a separate audio link, which the equipment log marks unavailable.

| Competing reading | Initially | After the change |
|---|---|---|
| The booking and dependency checks support the talk. | rejected | selected |
| An unavailable dependency blocks the planned use. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | booth booking | booth booking | pass (unchanged) |
| Blocks | audio unavailable | audio unavailable, booth closed | fail → pass |

**Why these senses matter**

- Relation · [reservation](../../tables/entries/operational-resource-capacity-demand.md) — The reservation must cover the space in the plan.
- Blocks · [dependency](../../tables/entries/system-composition-dependency.md) — The talk needs the separate link as well as the room.
- Context · [movement restriction](../../tables/entries/network-junction.md) — A connection may exist while one particular use remains blocked.

**Initial reading** · The space is reserved. The audio dependency is unavailable.

**Change one input** · The log now shows the audio link restored with no closure recorded for the booth.

**Mapped conditions** · audio unavailable → none found. All other check inputs stay fixed.

**Revised reading** · The booking and stated dependency pass. A speaking test would be a separate check.

Trace `shared-booth-initial` (incomplete) → `shared-booth-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
