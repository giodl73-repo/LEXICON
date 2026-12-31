# Which assertions about the object can travel with it?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `follow-a-museum-object`

**For whom** · A registrar reconciling two museum files for the same loan or exhibition.

Establish that the records identify the same object, then name the specific event each document can establish. Separate catalog choices, physical observations, display history and title to the object. Look for changes in the interval between the records.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Identity | Object or period identified in the evidence | matches | Object or period under review | — |
| Record | Kinds of evidence in the file | includes | Record needed for the stated assertion | — |

**Where to stop** · An inventory entry can support one assertion while leaving another open. The exercise evaluates documentation and cannot adjudicate ownership or attribute responsibility for damage.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Blue bowl

**Can the exhibition label credit the title Blue Bowl to its maker?**

The inventory card identifies the correct ceramic vessel by its accession number. Blue Bowl appears in a field marked descriptive catalog title. The exhibition needs maker attribution for that title.

| Competing reading | Initially | After the change |
|---|---|---|
| The record documents the maker's own title. | rejected | selected |
| The words may originate with a cataloger. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Identity | vessel seven | vessel seven | pass (unchanged) |
| Record | catalog card | maker title record | fail → pass |

**Why these senses matter**

- Identity · [creator title](../../tables/entries/artwork-title.md) — The title evidence must refer to the exhibited vessel.
- Record · [assigned art title](../../tables/entries/artwork-title.md) — A descriptive record supports catalog usage but leaves authorship open.
- Context · [interpretive label](../../tables/entries/curatorial-framing.md) — The label is a later presentation of the work and needs a source for each attribution.

**Initial reading** · Keep the descriptive label if useful, without attributing its words to the maker.

**Change one input** · A signed maker's inventory identifies vessel seven under the same title and predates the catalog.

**Kinds of evidence in the file** · catalog card → catalog card, maker title record. All other check inputs stay fixed.

**Revised reading** · The earlier record supports crediting this title to the maker for the identified vessel.

Trace `blue-bowl-initial` (incomplete) → `blue-bowl-revised` (complete).

## Red canvas

**Do the two records establish a change near the lower edge?**

Both reports identify the red canvas. An outgoing image shows the same corner clearly and lacks the visible mark in the return image. The reviewer checks only whether a change is documented.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison supports an observed change at this corner. | selected | rejected |
| The earlier image might cover a different region. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Identity | lower right | lower right | pass → fail |
| Record | outward detail, return detail | outward detail | pass (unchanged) |

**Why these senses matter**

- Identity · [condition notation](../../tables/entries/painting-condition-report.md) — The two observations must concern the same surface location.
- Record · [examination scope](../../tables/entries/painting-condition-report.md) — The outward photograph must have enough detail to reveal a comparable mark.
- Context · [object match](../../tables/entries/object-provenance.md) — A match to the same painting precedes any feature comparison.

**Initial reading** · The paired images support a visible change between examinations. They leave the cause open.

**Change one input** · A mounting diagram shows that the outward photograph was rotated and depicts the upper right corner.

**Object or period identified in the evidence** · lower right → upper right. All other check inputs stay fixed.

**Revised reading** · The earlier view concerns a different location. The lower mark is documented on return only.

Trace `red-canvas-initial` (complete) → `red-canvas-revised` (incomplete).

## Second stop

**Does the exhibition file establish display at the second stop?**

The archive identifies the print by its inventory number. The second venue appears in a tour catalog listing the print, but no installation record is attached.

| Competing reading | Initially | After the change |
|---|---|---|
| The print is documented on display at the second venue. | unresolved | selected |
| Tour catalog inclusion may survive a later substitution. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Identity | second venue | second venue | pass (unchanged) |
| Record | tour catalog | verified display | fail → pass |

**Why these senses matter**

- Identity · [exhibition venue](../../tables/entries/art-exhibition-history.md) — The question is specific to the second stop.
- Record · [display confirmation](../../tables/entries/art-exhibition-history.md) — A catalog lists the plan but cannot alone verify the final installation.
- Context · [curatorial selection](../../tables/entries/curatorial-framing.md) — Selection can precede a change to the objects ultimately shown.

**Initial reading** · The file documents catalog inclusion and the intended stop. Actual display remains open.

**Change one input** · The second venue supplies a dated open-gallery record that identifies the same print by number.

**Kinds of evidence in the file** · tour catalog → tour catalog, verified display. All other check inputs stay fixed.

**Revised reading** · Record actual display at that stop with the supporting date and identifier.

Trace `second-stop-initial` (incomplete) → `second-stop-revised` (complete).

## Bronze pair

**Does this file contain evidence of a title transfer for the bronze bird?**

The file has a receipt for a bronze fish and a temporary loan entry. A curator is investigating an asserted gift of a bronze bird. The bird and fish once traveled in the same box.

| Competing reading | Initially | After the change |
|---|---|---|
| The file documents a gift of the bird. | rejected | rejected |
| The item and type of record do not match the asserted gift. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Identity | bronze fish | bronze bird | fail → pass |
| Record | receipt, loan | title transfer record | fail (unchanged) |

**Why these senses matter**

- Identity · [entry receipt](../../tables/entries/museum-custody-title.md) — A shared shipment does not establish identity of the object.
- Record · [title transfer record](../../tables/entries/museum-custody-title.md) — A receipt or loan alone does not document a gift.
- Context · [possession](../../tables/entries/possession-ownership-property-interest-agreement-contract-exchange-transaction.md) — Holding an object and acquiring title to it are distinct assertions.

**Initial reading** · Both object identity and evidence of transfer are missing.

**Change one input** · The registrar locates the matching bird receipt and temporary loan entry in a second folder.

**Object or period identified in the evidence** · bronze fish → bronze bird. All other check inputs stay fixed.

**Revised reading** · Custody of the bird is documented. A transfer of title remains unverified.

Trace `bronze-pair-initial` (incomplete) → `bronze-pair-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
