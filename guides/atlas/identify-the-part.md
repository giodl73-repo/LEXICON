# Which physical part carries the claim?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `identify-the-part`

**For whom** · A registrar documenting a sculpture before a loan.

Draw a boundary around the object named in the record. Identify the part doing the work. Check the physical or documentary links needed to assign that part to this object.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Part | Item named in the record | matches | Part the claim concerns | — |
| Joins | Links documented | covers every item in | Links needed to support the assignment | — |

**Where to stop** · Inclusion in an inventory does not by itself decide artistic significance, title or permission to replace a part.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the museum track the old console through an organ rebuild?](#organ-console)

## Twin busts

**Do busts seven and eight come from the same mold?**

A foundry card for mold K names the two pours. A tag on seven confirms K. The tag on eight is missing. A curator wants both object tags before grouping the casts.

| Competing reading | Initially | After the change |
|---|---|---|
| The two object records support K. | rejected | selected |
| Only one object has the required link. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Part | mold K | mold K | pass (unchanged) |
| Joins | seven | seven, eight | fail → pass |

**Why these senses matter**

- Part · [casting mold](../../tables/entries/sculptural-cast.md) — The common model could have supplied several molds.
- Joins · [cast lineage](../../tables/entries/sculptural-cast.md) — The card names pours and the tags must connect them to the surviving busts.
- Context · [workshop repetition](../../tables/entries/workshop-production.md) — Repeating a design need not involve reuse of a particular tool.

**Initial reading** · The card suggests a pair. Only seven has been identified at object level.

**Change one input** · An underside photograph shows the tag for eight bearing K.

**Links documented** · seven → seven, eight. All other check inputs stay fixed.

**Revised reading** · Both object records now agree with the pour card. The surface finishes may still differ.

Trace `twin-busts-initial` (incomplete) → `twin-busts-revised` (complete).

## Carved knee

**Does the knee stand six centimeters above the carved field?**

A section connects the knee and local field. Both points carry survey marks. The report gives six centimeters from the field to the knee.

| Competing reading | Initially | After the change |
|---|---|---|
| Six centimeters describes the relief above the field. | selected | rejected |
| The figure includes the thickness of the base. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Part | local field | local field | pass → fail |
| Joins | knee mark, field mark | knee mark, field mark | pass (unchanged) |

**Why these senses matter**

- Part · [relief ground](../../tables/entries/sculptural-relief.md) — The datum belongs to the field beside the knee.
- Joins · [relief profile](../../tables/entries/sculptural-relief.md) — The section locates both endpoints on the sculpture.
- Context · [surface area](../../tables/entries/geometric-measure.md) — Surface area describes extent over the form and cannot supply the projection.

**Initial reading** · Both marks and the stated datum support six centimeters.

**Change one input** · The surveyor corrects the datum to the back of the slab. The field rises two centimeters from that back.

**Item named in the record** · local field → back of slab. All other check inputs stay fixed.

**Revised reading** · The knee stands four centimeters above the field. Six describes the full local thickness.

Trace `carved-knee-initial` (complete) → `carved-knee-revised` (incomplete).

## Blue bracket

**Does the blue bracket travel as part of the work?**

The loan form lists a blue bracket as a component. The artist's sketch shows its position. The registrar still needs a numbered inventory entry linking it to the work.

| Competing reading | Initially | After the change |
|---|---|---|
| The bracket qualifies for shipment with the work under this rule. | rejected | selected |
| The paperwork falls short of the shipping rule. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Part | component | component | pass (unchanged) |
| Joins | sketch | sketch, inventory entry | fail → pass |

**Why these senses matter**

- Part · [assembly function](../../tables/entries/sculptural-assemblage.md) — The claim concerns the assemblage itself.
- Joins · [ensemble record](../../tables/entries/sculptural-assemblage.md) — Position alone leaves open an exhibition support.
- Context · [display apparatus](../../tables/entries/installation-display.md) — A display device can travel alongside a work under separate instructions.

**Initial reading** · The sketch locates a bracket without identifying this one.

**Change one input** · A revised loan agreement accepts the artist's identifying sketch as sufficient documentation for this component.

**Links needed to support the assignment** · sketch, inventory entry → sketch. All other check inputs stay fixed.

**Revised reading** · The same documents now meet the shipping requirement. The inventory still needs a separate update.

Trace `blue-bracket-initial` (incomplete) → `blue-bracket-revised` (complete).

## Organ console

**Can the museum track the old console through an organ rebuild?**

The claim concerns continuity of the console. The inventory number belongs to the complete organ. Removal and return receipts identify a console by the same serial number.

| Competing reading | Initially | After the change |
|---|---|---|
| The cited inventory identifies the console continuously. | rejected | selected |
| The citation follows the instrument at the wrong level. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Part | whole organ | console | fail → pass |
| Joins | removal slip, return slip | removal slip, return slip | pass (unchanged) |

**Why these senses matter**

- Part · [continuity evidence](../../tables/entries/persistence-endurance-perdurance-continuity-replacement.md) — Continuity evidence has to follow the object under discussion.
- Joins · [component](../../tables/entries/system-composition-dependency.md) — The two records cover the component's journey through the shop.
- Context · [ensemble record](../../tables/entries/sculptural-assemblage.md) — A list of the whole assembly may omit individual parts.

**Initial reading** · The receipts agree with one another. The inventory citation still names only the organ.

**Change one input** · A component card links that serial number to the console before and after rebuilding.

**Item named in the record** · whole organ → console. All other check inputs stay fixed.

**Revised reading** · The card and receipts track the console through the rebuild. The identity of its internal switches remains open.

Trace `organ-console-initial` (incomplete) → `organ-console-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
