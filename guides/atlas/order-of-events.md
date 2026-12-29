# Does the cut establish what happened first?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `order-of-events`

**For whom** · A reader reconstructing a sequence from a novel, serial or film.

Define a single clock for the events under comparison. Confirm both marks belong to it. Test a strict precedence claim on that clock, then compare the result with the order of disclosure.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Clock | Scale of the first mark | matches | Scale of the second mark | — |
| Precedence | Proposed earlier event | falls strictly before | Proposed later event | positions on the named clock |

**Where to stop** · A cut or chapter break controls when a reader learns something. Event order alone cannot establish cause or settle a character’s motive. The numeric marks here are positions on a local timeline.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Late confession

**Did the confession precede the arrest?**

The serial prints the confession in installment 3 and the arrest in installment 4. A later chapter dates the arrest to story day 4. The only number beside the confession is its installment number.

| Competing reading | Initially | After the change |
|---|---|---|
| The confession prompted the arrest. | unresolved | retained-option |
| A flash-forward revealed a later confession early. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Clock | installment | story day | fail → pass |
| Precedence | 3 | 4 | pass (unchanged) |

**Why these senses matter**

- Clock · [publication installment](../../tables/entries/serialization.md) — The two matching numerals could belong to different sequences.
- Precedence · [story chronology](../../tables/entries/narrative-time.md) — Compare day numbers only after the clocks match.
- Context · [narrative disclosure](../../tables/entries/plot-function.md) — Early disclosure can be a plot device even when the event comes later.
- Context · [time instant](../../tables/entries/temporal-organization.md) — An event’s position within story time must be recovered separately from its release date.

**Initial reading** · Three is less than four, but the units differ. Recover a story date before asserting precedence.

**Change one input** · A dated letter places the confession on story day 3, independently of its installment number.

**Scale of the first mark** · installment → story day. All other check inputs stay fixed.

**Revised reading** · Day 3 precedes day 4. The timing permits the proposed cause, but only a link to the arresting officer would explain the arrest.

Trace `late-confession-initial` (incomplete) → `late-confession-revised` (complete).

## Reverse reaction

**Was the crowd filmed reacting to the flash?**

The film cuts from a flash to cheering. Synchronized production logs put the flash at second 42 and the crowd shot at second 39 of the same take.

| Competing reading | Initially | After the change |
|---|---|---|
| The crowd reacted to that flash. | rejected | retained-option |
| The editor made an earlier cheer read as a response. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Clock | take seconds | take seconds | pass (unchanged) |
| Precedence | 42 | 39 | fail → pass |

**Why these senses matter**

- Clock · [production chronology](../../tables/entries/image-montage.md) — A common timecode allows order to be tested.
- Precedence · [edit sequence](../../tables/entries/image-montage.md) — Screen order is the hypothesis to check against the logs.
- Context · [causal attribution](../../tables/entries/causal-reasoning.md) — A causal attribution to the flash requires a possible order and a route by which it reached the crowd.

**Initial reading** · The logged cheer came first. The cut creates an impression that the production order does not support.

**Change one input** · A corrected timecode places the flash at second 35.

**Proposed earlier event** · 42 → 35. All other check inputs stay fixed.

**Revised reading** · The flash could now precede the reaction. Sound or a wider shot could test what the crowd actually saw.

Trace `reverse-reaction-initial` (incomplete) → `reverse-reaction-revised` (complete).

## Locked garden

**Did the gardener change her mind before the midnight gate closure?**

The storyworld locks the garden at tick 12. The narrator reveals the gardener’s decision in the final paragraph through a note. The note’s writing time is unreadable. The story says the note records the moment of decision.

| Competing reading | Initially | After the change |
|---|---|---|
| The note strictly precedes the gate’s closure. | unresolved | rejected |
| The decision came after the gate closed. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Clock | garden ticks | garden ticks | pass (unchanged) |
| Precedence | **unknown** | 12 | unresolved → fail |

**Why these senses matter**

- Clock · [storyworld rule](../../tables/entries/setting-storyworld.md) — The garden clock governs both actions.
- Precedence · [character development](../../tables/entries/characterization.md) — The timing affects what can be inferred about the change of mind.

**Initial reading** · Late disclosure does not date the choice. Seek the note’s tick mark.

**Change one input** · A clean impression dates the note to tick 12 itself.

**Proposed earlier event** · **unknown** → 12. All other check inputs stay fixed.

**Revised reading** · The two marks coincide. Strict precedence fails, and a finer ordering rule would be needed to tell whether any opportunity remained.

Trace `locked-garden-initial` (incomplete) → `locked-garden-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
