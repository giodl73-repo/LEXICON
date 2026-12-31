# Which spatial relationship matters to the practice?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-the-practice`

**For whom** · An educator preparing a comparative visit to places of worship.

Use the account of the particular community to identify the relevant direction, route or threshold. Check the spatial evidence alongside the locally stated convention. Keep any permission specific to the activity and place.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Relation | Relation shown by the evidence | matches | Relation in the account | — |
| Authority | Context documented | covers every item in | Context needed for interpretation | — |

**Where to stop** · Plans and descriptions can locate features. They cannot establish an individual's intention, certify observance or grant a visitor access.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does a visitor's release cover this portrait in the traveling show?](#gallery-image)

## Turned hall

**Does the exhibition arrow show the direction identified by the mosque guide?**

The plan labels the prayer wall and the street entrance. A local guide confirms the wall. The exhibition arrow currently follows the street approach.

| Competing reading | Initially | After the change |
|---|---|---|
| The arrow follows the indicated prayer orientation. | rejected | selected |
| The arrow follows the entrance. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | entrance | prayer wall | fail → pass |
| Authority | plan key, site guide | plan key, site guide | pass (unchanged) |

**Why these senses matter**

- Relation · [mihrab location](../../tables/entries/qibla-orientation.md) — These two axes differ at this site.
- Authority · [orientation record](../../tables/entries/qibla-orientation.md) — The building feature and its interpretation must be linked.
- Context · [reference frame](../../tables/entries/geometric-reference-structure.md) — A frame identifies which direction an arrow represents.

**Initial reading** · The key is sufficient to see that the arrow follows the approach.

**Change one input** · The curator turns the arrow to point toward the marked prayer wall in the plan.

**Relation shown by the evidence** · entrance → prayer wall. All other check inputs stay fixed.

**Revised reading** · The diagram now agrees with the guide's description of this hall.

Trace `turned-hall-initial` (incomplete) → `turned-hall-revised` (complete).

## Garden circuit

**Can the archive call this recorded circuit devotional?**

An observer traces a walk around the stupa. A community guide describes the practice. No statement by the person walking has been linked to this record. The archive requires both accounts.

| Competing reading | Initially | After the change |
|---|---|---|
| The archive has its required attribution. | rejected | selected |
| The individual purpose remains unrecorded. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | around stupa | around stupa | pass (unchanged) |
| Authority | community guide | community guide, walker account | fail → pass |

**Why these senses matter**

- Relation · [circuit path](../../tables/entries/circumambulation.md) — The route must encircle the stated focus.
- Authority · [circuit convention](../../tables/entries/circumambulation.md) — The practice can be known while a particular walk serves another purpose.
- Context · [pilgrimage intention](../../tables/entries/pilgrimage-itinerary.md) — A journey's intention needs evidence beyond its destination.

**Initial reading** · The route and guide show a possible reading. The walker has yet to supply one.

**Change one input** · The walker gives a dated account calling this particular circuit devotional.

**Context documented** · community guide → community guide, walker account. All other check inputs stay fixed.

**Revised reading** · The description can now be attributed to this walker on the named occasion.

Trace `garden-circuit-initial` (incomplete) → `garden-circuit-revised` (complete).

## Two courts

**Does the notice cover entry to the inner court for this event?**

The site guide distinguishes two courts. A dated event notice from the shrine office names the inner court and states the visitor conditions.

| Competing reading | Initially | After the change |
|---|---|---|
| The notice addresses the inner court. | selected | rejected |
| The invitation concerns only the outer court. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | inner court | inner court | pass → fail |
| Authority | office, event date, conditions | office, event date, conditions | pass (unchanged) |

**Why these senses matter**

- Relation · [threshold crossing](../../tables/entries/shrine-threshold.md) — The question depends on the particular boundary named.
- Authority · [visitor condition](../../tables/entries/shrine-threshold.md) — The reported scope depends on issuer, occasion and terms.
- Context · [shrine custodianship](../../tables/entries/shrine-presence.md) — The local custodian identifies which area is being described.

**Initial reading** · The notice explicitly addresses that area for the named event. Its conditions still apply.

**Change one input** · The shrine office issues a correction limiting this event's notice to the outer court.

**Relation shown by the evidence** · inner court → outer court. All other check inputs stay fixed.

**Revised reading** · The invitation now gives no basis for a claim about the inner court.

Trace `two-courts-initial` (complete) → `two-courts-revised` (incomplete).

## Gallery image

**Does a visitor's release cover this portrait in the traveling show?**

A visitor agreed to a photograph for a local lobby. The gallery rule requires permission for the destination and an item record. The caption sheet identifies the portrait alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The file meets the traveling show's inclusion rule. | rejected | rejected |
| The visitor's choice does not cover the traveling show. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | local lobby | traveling show | fail (unchanged) |
| Authority | portrait | portrait, travel record | fail → pass |

**Why these senses matter**

- Relation · [consent](../../tables/entries/consent-assent-refusal-withdrawal-revocation.md) — The recorded choice concerns a specific use.
- Authority · [permission](../../tables/entries/access-permission-authorization-entitlement.md) — The gallery requires a matching permission record for the traveling exhibition.
- Context · [visitor condition](../../tables/entries/shrine-threshold.md) — Conditions tied to one place need to be checked again when the place changes.

**Initial reading** · The local choice and missing travel record both limit the use.

**Change one input** · A travel record is located. It repeats the visitor's decision for the local lobby only.

**Context documented** · portrait → portrait, travel record. All other check inputs stay fixed.

**Revised reading** · The paperwork is present. The visitor has still agreed only to the local use, so the file fails the show's rule.

Trace `gallery-image-initial` (incomplete) → `gallery-image-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
