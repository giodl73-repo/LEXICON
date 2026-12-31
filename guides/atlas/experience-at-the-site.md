# Does the new site preserve the encounter?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `experience-at-the-site`

**For whom** · A curator evaluating the experience specified for a work at a particular site.

Take the intended route as the unit of comparison. List the required encounters and then look for barriers along that route. Test from the visitor’s actual position and at the advertised time.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Route | Encounters possible on one route | covers every item in | Encounters required by the brief | — |
| Barriers | Conditions observed on that route | shares nothing with | Conditions that interrupt the encounter | — |

**Where to stop** · The brief here specifies necessary conditions. A route that satisfies them can still receive a different interpretation from a new public. Ask visitors before claiming the experience has been reproduced.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Mirror stair

**Does reinstalling every mirror recreate the stair work?**

The gallery placed all six mirrors at the correct intervals. Visitors enter from the landing above. The installation instructions require the reflection to appear only after the turn on ascent.

| Competing reading | Initially | After the change |
|---|---|---|
| The installed work preserves the specified sequence. | rejected | selected |
| An opposite approach changes the first revelation. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Route | turn, reflection | turn, reflection | pass (unchanged) |
| Barriers | descent first | descent first, reflection before turn | fail → pass |

**Why these senses matter**

- Route · [visitor path](../../tables/entries/installation-display.md) — The visitor can encounter both events.
- Barriers · [spatial prescription](../../tables/entries/installation-display.md) — The prescribed sequence constrains the approach.
- Context · [aesthetic experience](../../tables/entries/aesthetic-property-experience-judgment-taste-value.md) — A walk-through verifies an approach. A visitor’s experience of surprise would require direct evidence.

**Initial reading** · The components are present but the approach violates the sequence. Walk the route from below.

**Change one input** · The entrance is moved below the stair and a walk-through confirms that the first reflection follows the turn.

**Conditions observed on that route** · descent first → ascent first. All other check inputs stay fixed.

**Revised reading** · The revised approach meets the spatial test. A visitor study would be needed to compare surprise.

Trace `mirror-stair-initial` (incomplete) → `mirror-stair-revised` (complete).

## Bench listening

**Can a listener at the replacement bench still hear the two calls separately?**

The sound work pairs a short call at the gate with a distant response. At the replacement bench both sources are audible. In a noon test the response overlaps a regular announcement.

| Competing reading | Initially | After the change |
|---|---|---|
| The listener has a clear interval for both calls. | rejected | selected |
| A masking announcement obscures the response. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Route | gate call, response | gate call, response | pass (unchanged) |
| Barriers | announcement overlap | announcement overlap, echo overlap | fail → pass |

**Why these senses matter**

- Route · [listening position](../../tables/entries/sound-audition.md) — Both signals reach the listening point.
- Barriers · [propagation path](../../tables/entries/sound-audition.md) — Intervening sounds can obscure the second event.
- Context · [perceptual content](../../tables/entries/perception-sensation-appearance-illusion-hallucination.md) — What a listener can distinguish at the bench is a separate question from which sources emit a sound.

**Initial reading** · The path carries both sounds, but the scheduled interference defeats the specified test. Repeat at the proposed performance time.

**Change one input** · A timed rehearsal moves the two calls outside announcements and confirms no overlap at the bench.

**Conditions observed on that route** · announcement overlap → none found. All other check inputs stay fixed.

**Revised reading** · The calls now have an unobstructed interval at this position. This does not predict intelligibility at the gate.

Trace `bench-listening-initial` (incomplete) → `bench-listening-revised` (complete).

## Wall pair

**Can visitors compare the paired portraits in one glance?**

Two portraits face a common bench across adjacent walls. The exhibition label invites a comparison. A new partition is visible on the plan, but its height is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The bench still offers the intended juxtaposition. | unresolved | rejected |
| The partition may block a seated visitor’s view of one portrait. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Route | first portrait, second portrait | first portrait, second portrait | pass (unchanged) |
| Barriers | **unknown** | blocked sightline | unresolved → fail |

**Why these senses matter**

- Route · [display juxtaposition](../../tables/entries/curatorial-framing.md) — The curatorial pairing specifies both objects.
- Barriers · [visual occlusion](../../tables/entries/visual-viewpoint.md) — The plan alone lacks seated eye-height information.

**Initial reading** · Keep the proposed comparison conditional. Check lines of sight from the position named in the label.

**Change one input** · An eye-height photograph from the bench cuts off the second face.

**Conditions observed on that route** · **unknown** → blocked sightline. All other check inputs stay fixed.

**Revised reading** · The pairing exists in the catalog, while a seated visitor must move to make the comparison. Revise the label or restore the sightline.

Trace `wall-pair-initial` (incomplete) → `wall-pair-revised` (incomplete).

## Ferry memorial

**Can the memorial retain its public role after the ferry moves?**

The commission requires a river view and free access for passengers before departure. The new sculpture garden overlooks the river but lies outside the passenger route. Entry is free and open all day.

| Competing reading | Initially | After the change |
|---|---|---|
| The garden installation preserves the intended public encounter. | rejected | selected |
| Moving away from the approach loses the waiting passengers. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Route | river view | river view, waiting passengers | fail → pass |
| Barriers | open access | entry fee, closed before departure | pass (unchanged) |

**Why these senses matter**

- Route · [site dependency](../../tables/entries/site-relocation.md) — The original situation includes a relation to travelers.
- Barriers · [audience access](../../tables/entries/public-art-audience.md) — General access is a separate condition.

**Initial reading** · The garden meets the access condition but lacks the commissioning audience on that route. Observe the queue location.

**Change one input** · A permanent change routes the waiting line through the garden without changing access hours.

**Encounters possible on one route** · river view → river view, waiting passengers. All other check inputs stay fixed.

**Revised reading** · The route again reaches waiting passengers with the river in view. Their response to the relocated work remains an empirical question.

Trace `ferry-memorial-initial` (incomplete) → `ferry-memorial-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
