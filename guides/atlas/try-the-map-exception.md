# Did the map operation preserve the relation that matters?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `try-the-map-exception`

**For whom** · A GIS analyst checking a conversion or a spatial query.

Select a feature whose shape alone could mislead. State the relation the receiving layer must encode, then inspect a shared edge, touching point or crossing that separates the alternatives.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Relation | Relation represented | matches | Relation requested | — |
| Probe | Result on the exceptional feature | matches | Required result on that feature | — |

**Where to stop** · Geometric coincidence can support several real-world readings. A planar result supplies no bridge inventory or policy about ownership.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## River arc

**Will one edit update the river in both district rings?**

Both rings cite arc zero in the topology file. The second ring should traverse it backward but currently cites it forward.

| Competing reading | Initially | After the change |
|---|---|---|
| One stored edge serves both rings with the required orientation. | rejected | selected |
| The rings share an edge but the second path is misdirected. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | shared arc | shared arc | pass (unchanged) |
| Probe | forward | reverse | fail → pass |

**Why these senses matter**

- Relation · [arc reference](../../tables/entries/shared-arc-topology.md) — Both districts refer to the same stored coordinate sequence.
- Probe · [arc direction](../../tables/entries/shared-arc-topology.md) — The second ring enters at the opposite end of the river.
- Context · [line simplification](../../tables/entries/map-generalization.md) — A display at small scale can conceal a break at a ring junction.

**Initial reading** · One edit reaches both districts, yet the second ring follows the wrong direction.

**Change one input** · The second ring now cites minus one and decodes from the opposite endpoint.

**Result on the exceptional feature** · forward → reverse. All other check inputs stay fixed.

**Revised reading** · The common edit and the required traversal both hold.

Trace `river-arc-initial` (incomplete) → `river-arc-revised` (complete).

## Park fence

**Does the park selection include pins on the fence?**

The tool uses point intersections with the park polygon. An interior pin appears. A fence pin placed on the exact outer ring disappears when the results are exported.

| Competing reading | Initially | After the change |
|---|---|---|
| The delivered list follows the inclusive selection. | rejected | selected |
| The delivery drops a required boundary pin. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | inclusive | inclusive | pass (unchanged) |
| Probe | absent | present | fail → pass |

**Why these senses matter**

- Relation · [containment predicate](../../tables/entries/point-polygon-test.md) — The selected relation includes both the interior and the ring.
- Probe · [boundary result](../../tables/entries/point-polygon-test.md) — The edge pin reveals whether later handling preserved the predicate.
- Context · [containment](../../tables/entries/spatial-operating-context.md) — Containment in ordinary language may include the fence.

**Initial reading** · The query fits, but the exported list fails the fence test.

**Change one input** · The export no longer removes pins with a zero distance to the boundary.

**Result on the exceptional feature** · absent → present. All other check inputs stay fixed.

**Revised reading** · The list now passes the diagnostic point as well as the interior check.

Trace `park-fence-initial` (incomplete) → `park-fence-revised` (complete).

## Plot crossing

**Is this X ready for a planar face builder?**

The source group contains two crossing diagonals. One diagonal is split at the center. The other still passes through as a single segment.

| Competing reading | Initially | After the change |
|---|---|---|
| The intersection is fully represented for the planar operation. | rejected | selected |
| One line still contains an unsplit crossing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | interior crossing | interior crossing | pass (unchanged) |
| Probe | one split | both split | fail → pass |

**Why these senses matter**

- Relation · [interior crossing](../../tables/entries/planar-noding.md) — The two original lines intersect away from their ends in the shared plane.
- Probe · [split endpoint](../../tables/entries/planar-noding.md) — The face builder needs common endpoints on all incident arms.
- Context · [crossing level](../../tables/entries/network-junction.md) — A decision about traffic levels would require more than this geometric test.

**Initial reading** · The single split still leaves a segment crossing a node internally.

**Change one input** · The combined operation now produces four incident arms ending at one coordinate.

**Result on the exceptional feature** · one split → both split. All other check inputs stay fixed.

**Revised reading** · The X meets the local noding condition. Other intersections need their own check.

Trace `plot-crossing-initial` (incomplete) → `plot-crossing-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
