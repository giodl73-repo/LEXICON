# What does a dedication cover?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `dedication-and-use`

**For whom** · A curator or custodian describing a place, object or gathering.

Find the object of the dedication on the original plan or inventory. Then list the uses that the custodians or donors actually contemplated. Test one proposed use against both the named object and the stated terms.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Object | Item named in the record | matches | Item under discussion | — |
| Use | Recognized uses | includes | Proposed use | — |

**Where to stop** · Local terms establish the extent of this dedication. They leave ownership, sincerity, theological claims and the responses of other communities to separate inquiries.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Moving shrine

**Does permission to carry the shrine include its stone base?**

The festival book assigns a portable chest to the procession. A stone plinth remains at the usual stopping place. Organizers propose moving both.

| Competing reading | Initially | After the change |
|---|---|---|
| The plinth is authorized for this procession. | unresolved | selected |
| The carrying rule excludes the plinth. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | chest | plinth | fail → pass |
| Use | procession | procession | pass (unchanged) |

**Why these senses matter**

- Object · [portable shrine](../../tables/entries/shrine-presence.md) — The object named in the carrying rule fixes its reach.
- Use · [ritual itinerary](../../tables/entries/pilgrimage-itinerary.md) — The proposed journey follows the recognized route.
- Context · [sacred practice](../../tables/entries/ritual-ceremony-observance-sacred-practice-symbolic-action.md) — Movement of an object and the practice associated with a place can have different conditions.

**Initial reading** · The chest line is silent about the plinth. Request a separate inventory entry for the support.

**Change one input** · A second inventory line names the plinth for the same procession.

**Item named in the record** · chest → plinth. All other check inputs stay fixed.

**Revised reading** · Both articles now have a procession use. The status of the empty site still requires its own account.

Trace `moving-shrine-initial` (incomplete) → `moving-shrine-revised` (complete).

## Grain after ritual

**May the grain be taken to the public kitchen after the ceremony?**

A donor marked a sack for the spring rite. The ledger names this sack and lists altar display alone. Neighbors recall meals after other rites.

| Competing reading | Initially | After the change |
|---|---|---|
| This gift is dedicated for a meal after display. | unresolved | selected |
| The donor may have limited this sack to display. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | spring sack | spring sack | pass (unchanged) |
| Use | altar display | kitchen distribution | fail → pass |

**Why these senses matter**

- Object · [votive dedication](../../tables/entries/offering-sacrifice-dedication.md) — The donor’s mark links this item to the ledger.
- Use · [redistributed offering](../../tables/entries/offering-sacrifice-dedication.md) — Redistribution is a distinct later destination.
- Context · [custom](../../tables/entries/norm-convention-custom-practice-tradition.md) — Other years establish a custom worth asking about. The present donor’s terms still govern this sack.

**Initial reading** · Keep the grain’s later destination open. Earlier meals supply a precedent to investigate.

**Change one input** · A donor addendum names the kitchen after the display.

**Recognized uses** · altar display → altar display, kitchen distribution. All other check inputs stay fixed.

**Revised reading** · The sequence now supports distribution after display. Preserve the order when describing the gift.

Trace `grain-after-ritual-initial` (incomplete) → `grain-after-ritual-revised` (complete).

## Hall concert

**Does a new dedication allow concerts in the side hall?**

A plan marks the side hall as included in a dedication. The surviving schedule explicitly permits gatherings and concerts. Custodians debate whether a later restriction superseded it.

| Competing reading | Initially | After the change |
|---|---|---|
| The schedule includes a concert in the hall. | selected | rejected |
| A later reservation might limit the room to gatherings alone. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | side hall | side hall | pass (unchanged) |
| Use | gatherings, concerts | concerts | pass → fail |

**Why these senses matter**

- Object · [consecratory act](../../tables/entries/consecration-desecration.md) — The plan fixes the extent of the act.
- Use · [sacred use restriction](../../tables/entries/consecration-desecration.md) — The current use list controls this event.

**Initial reading** · Under the surviving schedule, a concert fits. Check the date of any superseding reservation.

**Change one input** · An amendment effective before the event restricts the room to gatherings alone.

**Recognized uses** · gatherings, concerts → gatherings. All other check inputs stay fixed.

**Revised reading** · The amended list excludes concerts. Calling a past concert a desecration would require a separate account of its date and participants.

Trace `hall-concert-initial` (complete) → `hall-concert-revised` (incomplete).

## Square and memorial

**Was the whole square dedicated to the annual civic vigil?**

The city records a civic vigil at the monument every year. One damaged line of the original dedication specifies vigil use. Its description of the assigned ground is gone.

| Competing reading | Initially | After the change |
|---|---|---|
| The vigil gives the entire square a continuing sacred public role. | unresolved | rejected |
| The dedication may refer only to the monument steps. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | **unknown** | whole square | unresolved → fail |
| Use | annual vigil | annual vigil | pass (unchanged) |

**Why these senses matter**

- Object · [public religious symbol](../../tables/entries/civil-religion.md) — The symbol’s location does not fix the dedicated perimeter.
- Use · [civil observance](../../tables/entries/civil-religion.md) — The ceremony itself is named.

**Initial reading** · Describe the observed vigil and withhold the boundary claim pending the survey.

**Change one input** · A survey attached to the dedication outlines only the steps.

**Item named in the record** · **unknown** → monument steps. All other check inputs stay fixed.

**Revised reading** · Limit the formal designation to the steps. The public may still experience the wider square as a memorial.

Trace `square-and-memorial-initial` (incomplete) → `square-and-memorial-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
