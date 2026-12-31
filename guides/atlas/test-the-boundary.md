# What does this line separate?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-the-boundary`

**For whom** · A geographer reviewing a boundary annotation on a public map.

Name the kind of boundary being used. Look for the specific spatial or institutional relationship needed for the label. Allow the same line to serve more than one purpose only where independently supported.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Boundary in the source | matches | Boundary in the claim | — |
| Relation | Relations established | includes | Relation required by the label | — |

**Where to stop** · This reading concerns the supplied geographic records. It cannot adjudicate disputed territory or determine anyone's legal rights.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does residence in the museum district define the members who elect the board?](#ward-seat)

## River bus

**Does the recorded journey cross the county line?**

The track meets the official county line. Both recorded points beside the contact are in the western county. The initial classification treats the contact as a turn.

| Competing reading | Initially | After the change |
|---|---|---|
| The track shows a passage between counties. | rejected | selected |
| The record shows only a touch. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | county line | county line | pass (unchanged) |
| Relation | same side, contact | opposite sides | fail → pass |

**Why these senses matter**

- Basis · [crossing boundary](../../tables/entries/boundary-crossing.md) — The river bends away from the official line nearby.
- Relation · [crossing event](../../tables/entries/boundary-crossing.md) — A passage requires locations on opposite sides in this exercise.
- Context · [cross border movement](../../tables/entries/mobility-displacement.md) — A geographic crossing is a movement event even without a change of home.

**Initial reading** · Two western points and a contact support a touch under the supplied track.

**Change one input** · A corrected track shows one uninterrupted crossing from west to east, with the next point on the eastern side.

**Relations established** · same side, contact → contact, opposite sides. All other check inputs stay fixed.

**Revised reading** · The corrected segment crosses the county line once. The passenger count remains unknown.

Trace `river-bus-initial` (incomplete) → `river-bus-revised` (complete).

## Island ward

**Is the detached ward surrounded by a single municipality?**

The municipal map shows an inland ward of A detached from its main area. Every segment of the land perimeter borders B. The exercise concerns municipal boundaries.

| Competing reading | Initially | After the change |
|---|---|---|
| The ward is entirely enclosed by B. | selected | rejected |
| Another municipality also touches its perimeter. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | municipal | municipal | pass (unchanged) |
| Relation | all B, detached | all B | pass → fail |

**Why these senses matter**

- Basis · [enclosing territory](../../tables/entries/enclave-exclave.md) — A ward-level line could split the surround without changing the municipality.
- Relation · [enclosure test](../../tables/entries/enclave-exclave.md) — The strict condition requires a single surrounding municipality.
- Context · [containment](../../tables/entries/spatial-operating-context.md) — Containment and membership can refer to different enclosing units.

**Initial reading** · The ward is detached from A and surrounded by B under this rule.

**Change one input** · A corrected segment borders C at the municipal level.

**Relations established** · all B, detached → B and C, detached. All other check inputs stay fixed.

**Revised reading** · Detachment from A survives. Enclosure by B alone fails.

Trace `island-ward-initial` (complete) → `island-ward-revised` (incomplete).

## Two counties

**Can the analyst assign district seven's entire count to North County?**

A crosswalk covers the requested census vintage. It lists the county containing the district office without describing the whole area.

| Competing reading | Initially | After the change |
|---|---|---|
| The record establishes full containment. | rejected | selected |
| The office location cannot establish the fit. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | census vintage | census vintage | pass (unchanged) |
| Relation | office in North | whole district in North | fail → pass |

**Why these senses matter**

- Basis · [geographic system](../../tables/entries/geographic-hierarchy.md) — The district changed after the census.
- Relation · [nested extent](../../tables/entries/geographic-hierarchy.md) — An administrative point can lie within a county while part of its district lies outside.
- Context · [geographic correspondence](../../tables/entries/territorial-change.md) — Geographic correspondence needs matching areas at the relevant time.

**Initial reading** · The correct year still leaves the district's extent in doubt.

**Change one input** · A boundary overlay confirms the full district lies in North at the census date.

**Relations established** · office in North → office in North, whole district in North. All other check inputs stay fixed.

**Revised reading** · For this count and vintage the assignment is supported. Other districts need the same test.

Trace `two-counties-initial` (incomplete) → `two-counties-revised` (complete).

## Ward seat

**Does residence in the museum district define the members who elect the board?**

The neighborhood association prints a museum district map. Its charter defines an electoral constituency by a separate membership roll. An outline labels the district a visitor zone.

| Competing reading | Initially | After the change |
|---|---|---|
| The map establishes the electorate. | rejected | rejected |
| The governing rule defines membership elsewhere. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | visitor zone | electoral district | fail → pass |
| Relation | visitor guidance | charter designation | fail (unchanged) |

**Why these senses matter**

- Basis · [constituency](../../tables/entries/political-representation-constituency-mandate-delegation-election.md) — The geographic audience of a museum need not coincide with a constituency.
- Relation · [constitutive norm](../../tables/entries/institution-constitutive-regulative-social-object-status-function-reified-relationship.md) — The charter would have to give the boundary this electoral role.
- Context · [parent geography](../../tables/entries/geographic-hierarchy.md) — A parent assignment in one system cannot be assumed in another.

**Initial reading** · The district label and the charter do different work.

**Change one input** · A map commission relabels the same outline as an electoral district without any charter amendment.

**Boundary in the source** · visitor zone → electoral district. All other check inputs stay fixed.

**Revised reading** · The map now carries the proposed label. The membership rule still supplies no authority for it.

Trace `ward-seat-initial` (incomplete) → `ward-seat-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
