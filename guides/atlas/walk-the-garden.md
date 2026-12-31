# Where along the route can a visitor have this experience?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `walk-the-garden`

**For whom** · A landscape historian testing the claims in a garden guide.

Stand at the specified point on the intended route. List the barriers present under the same conditions. Check for a conflict with the particular view or passage the account promises.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Station | Place of observation | matches | Place named in the account | — |
| Obstruction | Conditions observed | shares nothing with | Conditions that defeat the claim | — |

**Where to stop** · An open route or view today establishes a possibility. Its historical design and the experience of individual visitors need separate evidence.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Is the marsh spur passable for the survey cart this morning?](#marsh-spur)

## Hedge window

**Can someone at the summer gate see the bell tower?**

The guide promises a view from the gate at eye level. A July photograph from that spot shows a low rail and an unbroken leafy hedge across the tower.

| Competing reading | Initially | After the change |
|---|---|---|
| The July route delivers the promised view. | rejected | selected |
| The hedge blocks the view at the stated point. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Station | gate | gate | pass (unchanged) |
| Obstruction | rail, leaf screen | leaf screen, solid wall | fail → pass |

**Why these senses matter**

- Station · [vista station](../../tables/entries/designed-vista.md) — A photograph from the terrace would test a different promise.
- Obstruction · [vista screen](../../tables/entries/designed-vista.md) — The rail is below the sightline. The hedge covers the target.
- Context · [viewing station](../../tables/entries/visual-viewpoint.md) — A viewing station anchors a claim about which objects can be seen.

**Initial reading** · The hedge crosses the sightline at the right spot and season.

**Change one input** · A second July survey after pruning records the rail and an unobstructed view through the opening.

**Conditions observed** · rail, leaf screen → rail. All other check inputs stay fixed.

**Revised reading** · The view is available after pruning. The observation does not date the original design.

Trace `hedge-window-initial` (incomplete) → `hedge-window-revised` (complete).

## Pool bend

**Is the pool hidden all the way to the bend on the upper fork?**

An observer walks the upper fork and records a high bank and dense shrubs before a first view at the bend. An earlier opening would defeat the guide's description.

| Competing reading | Initially | After the change |
|---|---|---|
| The pool stays hidden until the bend. | selected | rejected |
| An earlier gap gives it away. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Station | upper fork | upper fork | pass (unchanged) |
| Obstruction | high bank, shrubs | early gap | pass → fail |

**Why these senses matter**

- Station · [walk branch](../../tables/entries/garden-circulation.md) — The low path has a different order.
- Obstruction · [concealment stretch](../../tables/entries/garden-circulation.md) — One opening before the bend would suffice.
- Context · [route](../../tables/entries/spatial-operating-context.md) — The path taken fixes the order in which places are reached.

**Initial reading** · This walk supports the guide's sequence.

**Change one input** · A return visit finds an opening in the shrubs halfway up the fork with a clear view of the pool.

**Conditions observed** · high bank, shrubs → high bank, early gap. All other check inputs stay fixed.

**Revised reading** · The reveal now comes before the bend on the same route.

Trace `pool-bend-initial` (complete) → `pool-bend-revised` (incomplete).

## Trellis seat

**Does the trellis screen the bench from the road?**

A report from the path behind the bench lists a low wall and a gap toward the road. Screening requires no road-facing gap at the seated position.

| Competing reading | Initially | After the change |
|---|---|---|
| The file establishes screening at the bench. | rejected | rejected |
| The file leaves screening unproved. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Station | rear path | bench | fail → pass |
| Obstruction | wall, road gap | road gap | fail (unchanged) |

**Why these senses matter**

- Station · [enclosure interior](../../tables/entries/garden-enclosure.md) — The path has a different sightline.
- Obstruction · [edge porosity](../../tables/entries/garden-enclosure.md) — A road-facing opening defeats the specified screen.
- Context · [containment](../../tables/entries/spatial-operating-context.md) — Being inside a perimeter says little about what is visible through it.

**Initial reading** · The observer stood elsewhere and also saw a potential opening.

**Change one input** · A seated observer confirms exactly the same wall and road-facing gap.

**Place of observation** · rear path → bench. All other check inputs stay fixed.

**Revised reading** · The relevant position now confirms a break in the screen. The trellis does not meet the brief.

Trace `trellis-seat-initial` (incomplete) → `trellis-seat-revised` (incomplete).

## Marsh spur

**Is the marsh spur passable for the survey cart this morning?**

The field log describes the east spur. The cart is assigned to the west spur. The recorded surface has gravel and dew. Standing water or a fallen tree would stop the cart under the team's route rule.

| Competing reading | Initially | After the change |
|---|---|---|
| The log clears the assigned spur under the rule. | rejected | selected |
| The log concerns a different route. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Station | east spur | west spur | fail → pass |
| Obstruction | gravel, dew | standing water, fallen tree | pass (unchanged) |

**Why these senses matter**

- Station · [route](../../tables/entries/spatial-operating-context.md) — The cart needs a continuous passage on the chosen branch.
- Obstruction · [environment](../../tables/entries/geographic-place-environment-weather-climate-earth-system-environmental-change.md) — The comparison asks about stated environmental obstacles.
- Context · [walk branch](../../tables/entries/garden-circulation.md) — A branch leads to its own sequence of conditions.

**Initial reading** · The surface description would pass on the east. The west remains unchecked.

**Change one input** · A corrected GPS tag places the entire inspection on the west spur.

**Place of observation** · east spur → west spur. All other check inputs stay fixed.

**Revised reading** · The west log now passes the stated screen for this morning. Later conditions remain open.

Trace `marsh-spur-initial` (incomplete) → `marsh-spur-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
