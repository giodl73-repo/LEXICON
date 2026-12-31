# When is a departure still a valid performance?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `allowed-variation`

**For whom** · A reviewer comparing a rendition, rehearsal or move with a stated convention.

Identify the controlling version for the event. Separate fixed constraints from places where performers or players may choose. Compare the observed variation with those permissions, then evaluate skill or effect separately.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Authority | Source of the permission | matches | Source governing this event | — |
| Latitude | Permitted variations | includes | Observed variation | — |

**Where to stop** · A performance can satisfy its convention and still disappoint. A successful outcome cannot by itself establish compliance with the governing version.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Diagonal exit

**Does taking the diagonal exit depart from the dance?**

A teaching notation suggests a curved exit. The production note allows either route so long as the dancers meet at center. The filmed cast takes the diagonal and meets at center.

| Competing reading | Initially | After the change |
|---|---|---|
| The controlling instruction fixes the curve for this rendition. | rejected | selected |
| The production treats the meeting point as fixed and the route as variable. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | production note | production note | pass (unchanged) |
| Latitude | curve, diagonal | diagonal | pass → fail |

**Why these senses matter**

- Authority · [dance notation](../../tables/entries/choreography-notation.md) — The quoted production instruction governs this cast.
- Latitude · [movement pathway](../../tables/entries/choreography-notation.md) — Check the route separately from the shared destination.
- Context · [notational specification](../../tables/entries/abstract-work-notational-specification-performance-instance-compliance-condition-autographic-allographic.md) — An instruction can leave the means of reaching a required location open.

**Initial reading** · The diagonal is within the stated latitude. Establish which note was effective before labeling a deviation.

**Change one input** · A dated replacement note in force for this performance requires the curve alone.

**Permitted variations** · curve, diagonal → curve. All other check inputs stay fixed.

**Revised reading** · The cast reaches center but departs from the revised route. The two findings can stand together.

Trace `diagonal-exit-initial` (complete) → `diagonal-exit-revised` (incomplete).

## Held cue

**Did the performer miss the entry by waiting for a reply?**

The rehearsal log allows the speaker to wait for an audience answer. The performance promptbook lists the same cue but gives no such direction in the extract. The speaker waits.

| Competing reading | Initially | After the change |
|---|---|---|
| The delay is a permitted improvisation. | unresolved | selected |
| A rehearsal experiment may have been dropped from the final staging. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | rehearsal log | performance promptbook | fail → pass |
| Latitude | wait for reply | wait for reply | pass (unchanged) |

**Why these senses matter**

- Authority · [production record](../../tables/entries/rehearsal-staging.md) — An experimental instruction may expire before the show.
- Latitude · [improvisational latitude](../../tables/entries/improvisation-convention.md) — Waiting is explicitly allowed by the rehearsal note.

**Initial reading** · The delay fits rehearsal practice. Retrieve the approved direction before judging the public performance.

**Change one input** · The approved promptbook appendix retains the waiting option unchanged.

**Source of the permission** · rehearsal log → performance promptbook. All other check inputs stay fixed.

**Revised reading** · The appendix carries that option into performance. Timing can be evaluated artistically without calling this wait a missed cue.

Trace `held-cue-initial` (incomplete) → `held-cue-revised` (complete).

## Reduced ensemble

**Does the touring rendition follow the authorized arrangement?**

The touring roster replaces a pair of performers with one. The arrangement is clearly identified but the page specifying permitted forces is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The change fits the touring arrangement. | unresolved | selected |
| The loss of a required part may constitute a separate adaptation. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | touring edition | touring edition | pass (unchanged) |
| Latitude | **unknown** | combined roles | unresolved → pass |

**Why these senses matter**

- Authority · [source version](../../tables/entries/performance-arrangement.md) — Compare the rendition with the touring version.
- Latitude · [performing forces](../../tables/entries/performance-arrangement.md) — The missing page would specify whether one person can cover both roles.
- Context · [work compliance condition](../../tables/entries/abstract-work-notational-specification-performance-instance-compliance-condition-autographic-allographic.md) — Compliance is relative to the selected specification.

**Initial reading** · Preserve the observed change of personnel. Do not infer permission merely because the version is intended for touring.

**Change one input** · A complete copy explicitly permits one performer to assume both roles.

**Permitted variations** · **unknown** → combined roles, alternating roles. All other check inputs stay fixed.

**Revised reading** · The staffing variation is authorized. Whether the performance met every other realization condition remains open.

Trace `reduced-ensemble-initial` (incomplete) → `reduced-ensemble-revised` (complete).

## Rerolled die

**Was the winning move a legal strategy at this table?**

A player rerolled an unfavorable throw and won. A house-rule card permits one reroll. The match registration specifies the tournament rules, which contain no such option.

| Competing reading | Initially | After the change |
|---|---|---|
| The player used an available strategic choice. | rejected | selected |
| The player used a house option in a match where the tournament rules applied. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | house card | tournament rules | fail → pass |
| Latitude | one reroll | one reroll | pass (unchanged) |

**Why these senses matter**

- Authority · [house rule](../../tables/entries/game-convention.md) — The governing rule set decides which action is available.
- Latitude · [strategic choice](../../tables/entries/skill-chance-strategy.md) — The player chose to reroll. The result of the throw remains a chance event.
- Context · [convention](../../tables/entries/norm-convention-custom-practice-tradition.md) — A familiar table convention needs an effective role in this match to settle the dispute.

**Initial reading** · The local card cannot authorize a tournament move. Check the registered format before evaluating the win.

**Change one input** · The organizer corrects the registration and confirms that this table was a house-rules exhibition.

**Source governing this event** · tournament rules → house card. All other check inputs stay fixed.

**Revised reading** · The reroll now qualifies as an available strategy. A favorable result alone provides little evidence of superior skill.

Trace `rerolled-die-initial` (incomplete) → `rerolled-die-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
