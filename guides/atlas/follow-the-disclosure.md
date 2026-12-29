# When does the story answer its own question?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `follow-the-disclosure`

**For whom** · A reading group tracing a shift in what the audience can know.

Name the question and whose knowledge matters. Put the relevant events in narrated order. Check for the detail that establishes the claimed change, distinguishing a possibility from a confirmed answer.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Order | Order given by the account | matches | Order the reading needs | — |
| Turn | Details in the passage | includes | Evidence of the proposed change | — |

**Where to stop** · An ending can resolve one uncertainty while preserving another. This comparison says little about how satisfying an ending feels.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the report tell the listener when the pump actually stopped?](#quiet-alarm)

## Last envelope

**Does the ending settle whether the appeal arrived?**

The appeal leaves the village before the final chapter. The last page describes a sealed envelope on the clerk's desk. The reader needs a link to this appeal.

| Competing reading | Initially | After the change |
|---|---|---|
| The ending confirms arrival. | rejected | selected |
| Another envelope could fit. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Order | after dispatch | after dispatch | pass (unchanged) |
| Turn | sealed envelope | appeal number | fail → pass |

**Why these senses matter**

- Order · [terminal position](../../tables/entries/narrative-closure.md) — The desk scene must follow the dispatch.
- Turn · [settlement cue](../../tables/entries/narrative-closure.md) — A matching identifier separates the appeal from ordinary mail.
- Context · [narrative disclosure](../../tables/entries/plot-function.md) — A final disclosure can settle only one thread.

**Initial reading** · The timing fits. The unmarked envelope leaves the question open.

**Change one input** · A detail in the final illustration shows the matching appeal number.

**Details in the passage** · sealed envelope → sealed envelope, appeal number. All other check inputs stay fixed.

**Revised reading** · Arrival is settled. The clerk's decision remains open.

Trace `last-envelope-initial` (incomplete) → `last-envelope-revised` (complete).

## Scar and name

**Does the captain recognize her brother at the quay?**

She treats the visitor as a stranger before the landing. At the quay she calls him her brother and mentions a shared memory.

| Competing reading | Initially | After the change |
|---|---|---|
| The quay scene establishes recognition. | selected | rejected |
| The captain knew his identity earlier. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Order | ignorance before landing | ignorance before landing | pass → fail |
| Turn | kinship address, shared memory | kinship address | pass (unchanged) |

**Why these senses matter**

- Order · [prior ignorance](../../tables/entries/narrative-recognition.md) — Recognition at the quay needs an earlier gap.
- Turn · [identity discovery](../../tables/entries/narrative-recognition.md) — The acknowledgment establishes her understanding by this scene.
- Context · [character continuity](../../tables/entries/characterization.md) — The identification links the visitor to a person in an earlier episode.

**Initial reading** · The shift from stranger to brother supports recognition by the quay scene.

**Change one input** · A restored private note shows that she identified him at sea and planned the greeting.

**Order given by the account** · ignorance before landing → knowledge before landing. All other check inputs stay fixed.

**Revised reading** · The quay now stages an acknowledgment of something she already knew.

Trace `scar-and-name-initial` (complete) → `scar-and-name-revised` (incomplete).

## Torn ticket

**Can the torn corner foreshadow the failed inspection in this edition?**

The ticket fails inspection in chapter four. A scene showing the torn corner occurs earlier in story time but appears in chapter five. The rule rejecting torn tickets is printed at the opening.

| Competing reading | Initially | After the change |
|---|---|---|
| The damage is disclosed in time to serve as a clue. | rejected | selected |
| The damage is revealed retrospectively. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Order | after inspection | before inspection | fail → pass |
| Turn | torn corner, posted rule | torn corner | pass (unchanged) |

**Why these senses matter**

- Order · [early placement](../../tables/entries/foreshadowing.md) — The relevant order is the order of reading.
- Turn · [forecast link](../../tables/entries/foreshadowing.md) — The posted rule connects the specific damage to a possible refusal.
- Context · [foresight record](../../tables/entries/hindsight-bias.md) — A later outcome can change estimates of what was foreseeable.

**Initial reading** · The rule is available, but the damage only appears afterward.

**Change one input** · A different edition places the damage scene in chapter two without changing its content.

**Order given by the account** · after inspection → before inspection. All other check inputs stay fixed.

**Revised reading** · Readers of this edition can anticipate trouble at inspection. They need not predict it with certainty.

Trace `torn-ticket-initial` (incomplete) → `torn-ticket-revised` (complete).

## Quiet alarm

**Does the report tell the listener when the pump actually stopped?**

An account announces an alarm and then describes the stop. It records a transition before the alarm but gives no details of what changed. A reader requires an explicit loss of rotation before the alarm.

| Competing reading | Initially | After the change |
|---|---|---|
| The account identifies that stop. | rejected | selected |
| The transition may belong to another part of the system. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Order | before alarm | before alarm | pass (unchanged) |
| Turn | state change | rotation stopped | fail → pass |

**Why these senses matter**

- Order · [transition](../../tables/entries/state-event-transition-process-lifecycle.md) — The claim places the physical change before the signal.
- Turn · [narrative disclosure](../../tables/entries/plot-function.md) — A later disclosure needs to identify which state changed.
- Context · [identity discovery](../../tables/entries/narrative-recognition.md) — A cue can prompt a discovery without specifying its content.

**Initial reading** · The time order is given. The transition is still unnamed.

**Change one input** · The reporter identifies the earlier change as the end of rotation.

**Details in the passage** · state change → state change, rotation stopped. All other check inputs stay fixed.

**Revised reading** · The account now places the stop before the alarm even though the listener hears about the alarm first.

Trace `quiet-alarm-initial` (incomplete) → `quiet-alarm-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
