# Which leg of the journey can the source establish?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `retrace-the-journey`

**For whom** · A researcher annotating a historical travel account.

Fix the place and episode being claimed. Identify the kind of trace that would document it. Check whether the record supplies that trace or only a reference to a possible destination.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Episode | Place or episode documented | matches | Place or episode claimed | — |
| Trace | Traces available | includes | Trace needed for the claim | — |

**Where to stop** · A recorded visit supports presence at a point. It cannot by itself supply an exact intervening path, the purpose of travel or the views of local residents.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the old name Reed End put the runner on the marsh trail?](#two-marshes)

## Quay flags

**Did the visitor personally see the flags rise on the quay?**

The diary places the visitor at the quay that afternoon. It reports a guide's account of the flag raising without giving the visitor's own view.

| Competing reading | Initially | After the change |
|---|---|---|
| The source documents direct observation. | rejected | selected |
| The source supplies a report through the guide. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Episode | quay afternoon | quay afternoon | pass (unchanged) |
| Trace | guide account | personal observation | fail → pass |

**Why these senses matter**

- Episode · [encounter location](../../tables/entries/travel-testimony.md) — The event and traveler must coincide at the relevant stop.
- Trace · [traveler presence](../../tables/entries/travel-testimony.md) — A reported explanation cannot stand in for a first-person sighting.
- Context · [firsthand report](../../tables/entries/testimony-dependence.md) — A firsthand report concerns the event a witness actually experienced.

**Initial reading** · The visitor was nearby. The passage gives the guide as its source.

**Change one input** · A facing page adds a first-person description of the flags rising at that stop.

**Traces available** · guide account → guide account, personal observation. All other check inputs stay fixed.

**Revised reading** · The diarist reports seeing the event. The guide remains the source of its stated meaning.

Trace `quay-flags-initial` (incomplete) → `quay-flags-revised` (complete).

## Ice log

**Is the sighting recorded in a surviving field entry for the north leg?**

The index identifies a north-leg sighting and points to a dated field leaf as well as a printed report.

| Competing reading | Initially | After the change |
|---|---|---|
| The original entry survives for the leg in question. | selected | rejected |
| The file contains only later reporting of that sighting. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Episode | north leg | north leg | pass (unchanged) |
| Trace | field leaf, report | field leaf | pass → fail |

**Why these senses matter**

- Episode · [log interval](../../tables/entries/expedition-log.md) — A separate southern leg has its own log.
- Trace · [field record](../../tables/entries/expedition-log.md) — The historical claim needs an inscription from the journey.
- Context · [inscription occasion](../../tables/entries/diary-inscription.md) — The occasion of writing can differ from the date of the event.

**Initial reading** · The index supports the claim through the dated field leaf.

**Change one input** · A correction identifies the alleged field leaf as a page copied for the published report.

**Traces available** · field leaf, report → report. All other check inputs stay fixed.

**Revised reading** · The sighting survives in the report. Its original field entry is still unlocated.

Trace `ice-log-initial` (complete) → `ice-log-revised` (incomplete).

## Ferry docket

**Does the docket place the party on the ferry route between Elm and Bay?**

A journey account joins Elm to Bay. A torn docket names a ferry but the surviving heading refers to another leg. The project needs a crossing receipt tied to this trip.

| Competing reading | Initially | After the change |
|---|---|---|
| The record locates the party on the Elm to Bay ferry. | rejected | rejected |
| The route remains conjectural. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Episode | Bay to Ridge | Elm to Bay | fail → pass |
| Trace | ferry name | crossing receipt | fail (unchanged) |

**Why these senses matter**

- Episode · [stage endpoints](../../tables/entries/historical-itinerary.md) — A common ferry name can occur on different stages.
- Trace · [route witness](../../tables/entries/historical-itinerary.md) — A receipt tied to the party would distinguish the crossing from a proposed stop.
- Context · [survey vintage](../../tables/entries/historical-map.md) — A map of the right period can show which crossings existed.

**Initial reading** · The heading and the missing receipt both weaken the route claim.

**Change one input** · A join to the preceding page establishes that the ferry name belongs to the Elm to Bay leg.

**Place or episode documented** · Bay to Ridge → Elm to Bay. All other check inputs stay fixed.

**Revised reading** · The heading is resolved. Naming a ferry still falls short of recording a crossing.

Trace `ferry-docket-initial` (incomplete) → `ferry-docket-revised` (incomplete).

## Two marshes

**Does the old name Reed End put the runner on the marsh trail?**

A route card signed by the runner names Reed End at an eastern marsh trail checkpoint. Two places have used the name. The historical gazetteer identifies the eastern marsh. A western meadow is the alternative.

| Competing reading | Initially | After the change |
|---|---|---|
| Both sources point to the eastern marsh trail. | selected | rejected |
| The period name points to the western meadow despite the trail record. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Episode | eastern marsh | eastern marsh | pass → fail |
| Trace | marsh, trail checkpoint | trail checkpoint | pass (unchanged) |

**Why these senses matter**

- Episode · [named feature](../../tables/entries/historical-toponymy.md) — The name needs a particular geographic referent.
- Trace · [route](../../tables/entries/spatial-operating-context.md) — The signed checkpoint ties the route to a traveler.
- Context · [stage endpoints](../../tables/entries/historical-itinerary.md) — An itinerary can be reconstructed only after resolving its named stops.

**Initial reading** · The feature and trail evidence agree for the eastern site.

**Change one input** · A dated gazetteer correction assigns Reed End in this period to the western meadow.

**Place or episode documented** · eastern marsh → western meadow. All other check inputs stay fixed.

**Revised reading** · The checkpoint remains evidence for the trail. The name now points elsewhere, so reconcile the two records before assigning a route.

Trace `two-marshes-initial` (complete) → `two-marshes-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
