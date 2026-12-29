# What survives a change of musical notation or tuning?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `state-the-invariant`

**For whom** · An arranger comparing a rehearsal description with a source part.

Identify the property that must stay fixed under the proposed transformation. Name the changes that would violate it. A weaker comparison may survive when a stronger one fails.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Property | Property compared | matches | Property the claim preserves | — |
| Violations | Differences recorded | shares nothing with | Differences that would break the claim | — |

**Where to stop** · A structural match addresses only the chosen features. It leaves the identity, quality and interpretation of a performance open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the translated invitation count as equivalent for the ceremony?](#formal-invite)

## Octave desk

**Does the copyist's test establish exact unison?**

Two parts have different notation. The copyist converts to sounding pitch and finds the same pitch class an octave apart.

| Competing reading | Initially | After the change |
|---|---|---|
| The conversion supports exact unison. | rejected | selected |
| An octave still separates the targets. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Property | sounding pitch | sounding pitch | pass (unchanged) |
| Violations | octave | octave, other interval | fail → pass |

**Why these senses matter**

- Property · [sounding pitch](../../tables/entries/instrument-transposition.md) — An exact unison comparison needs a common sounding basis.
- Violations · [octave displacement](../../tables/entries/instrument-transposition.md) — Matching class alone allows an octave difference.
- Context · [arrangement choice](../../tables/entries/performance-arrangement.md) — Redistributing a part can also shift it into another register.

**Initial reading** · The class agrees. The specified heights differ.

**Change one input** · A corrected conversion removes a duplicated octave offset. The sounding heights coincide.

**Differences recorded** · octave → none found. All other check inputs stay fixed.

**Revised reading** · The notation now calls for unison. The tuning of an actual performance remains to be heard.

Trace `octave-desk-initial` (incomplete) → `octave-desk-revised` (complete).

## Shared anchor

**Do the two presets specify the same tuning across the range?**

The preset sheets list the same interval system and the same reference frequency. They differ in tone color. The editor compares tuning specifications alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The presets share the tuning specification. | selected | rejected |
| Their tuning instructions differ. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Property | interval system | interval system | pass (unchanged) |
| Violations | tone color | anchor, interval rule | pass → fail |

**Why these senses matter**

- Property · [interval system](../../tables/entries/tuning-reference.md) — The claim includes the relationships among pitches.
- Violations · [pitch standard](../../tables/entries/tuning-reference.md) — A shift in the reference or the interval rule would change the tuning.
- Context · [frequency](../../tables/entries/periodic-wave-quantity.md) — The reference names a frequency under the chosen convention.

**Initial reading** · The listed settings agree on tuning. Timbre may still differ.

**Change one input** · The second sheet is corrected to a different reference frequency while retaining the interval rule.

**Differences recorded** · tone color → tone color, anchor. All other check inputs stay fixed.

**Revised reading** · The system remains shared but the anchor has moved. The full specification differs.

Trace `shared-anchor-initial` (complete) → `shared-anchor-revised` (incomplete).

## Wider leap

**Do the two analyses agree on the coarse contour?**

Both analysts compare directions only. The second marks a wider leap and stronger accent. Their aligned comparison initially reports no reversal.

| Competing reading | Initially | After the change |
|---|---|---|
| The directional descriptions agree. | selected | rejected |
| A reversed movement breaks the match. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Property | direction | direction | pass (unchanged) |
| Violations | leap size, accent | direction reversal | pass → fail |

**Why these senses matter**

- Property · [contour grain](../../tables/entries/melodic-contour.md) — The exercise ignores size and emphasis.
- Violations · [pitch direction](../../tables/entries/melodic-contour.md) — The criterion is sensitive to direction only.
- Context · [equivalence](../../tables/entries/similarity-difference-analogy-equivalence-match.md) — An equivalence depends on the features kept in the comparison.

**Initial reading** · The wider leap changes detail without disturbing the stated equivalence.

**Change one input** · The analysts correct one sign and identify a reversed movement.

**Differences recorded** · leap size, accent → leap size, accent, direction reversal. All other check inputs stay fixed.

**Revised reading** · The descriptions now differ even at the coarse level.

Trace `wider-leap-initial` (complete) → `wider-leap-revised` (incomplete).

## Formal invite

**Can the translated invitation count as equivalent for the ceremony?**

The brief preserves both the requested action and formal address. The translation preserves the action but turns the address informal. The evaluator compared the action alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The evaluation establishes equivalence for the brief. | rejected | rejected |
| The informal address conflicts with the brief. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Property | action only | action and address | fail → pass |
| Violations | informal address | changed action, informal address | fail (unchanged) |

**Why these senses matter**

- Property · [equivalence](../../tables/entries/similarity-difference-analogy-equivalence-match.md) — The proposed relation must retain all the specified features.
- Violations · [translation equivalence](../../tables/entries/translation-paraphrase-equivalence-adaptation-transcreation.md) — An informal form changes the register required by this brief.
- Context · [contour equivalence](../../tables/entries/melodic-contour.md) — A reduced description can mask a difference that matters at a finer level.

**Initial reading** · The action matches. The register remains outside the evaluation and has changed.

**Change one input** · The evaluator expands the comparison to cover both features. The wording stays fixed.

**Property compared** · action only → action and address. All other check inputs stay fixed.

**Revised reading** · The revised check now covers the right properties and exposes the register mismatch.

Trace `formal-invite-initial` (incomplete) → `formal-invite-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
