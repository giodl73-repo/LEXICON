# Which musical feature could the listener or player actually identify?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `separate-the-musical-cues`

**For whom** · A music student deciding what to compare before describing the result.

Choose the property to be explained and the musical reference that gives it meaning. Check whether the example preserves what the proposed distinction needs. Specify the practice or instrument where it holds.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Reference | Reference used in the example | matches | Reference needed for the claim | — |
| Cue | Information available to the student | includes | Cue required for this distinction | — |

**Where to stop** · A cue used for analysis can disappear in a reduction. A controlled comparison supports an interpretation of these examples. Preferences and judgments of musical quality need more.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the student verify a single transposition of a passage?](#contour-transposition)

## Held part

**Can this reduction show which part held its pitch?**

The two-part source is reduced to successive interval labels. The edition says which line was upper at the start. The reduced page omits the continuations of individual parts.

| Competing reading | Initially | After the change |
|---|---|---|
| The reduction preserves the held part’s identity. | rejected | selected |
| Only the changing intervals survive on that page. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | same two parts | same two parts | pass (unchanged) |
| Cue | interval labels | part continuations | fail → pass |

**Why these senses matter**

- Reference · [voice tracking](../../tables/entries/counterpoint-harmony.md) — The reduction refers to the same pair throughout.
- Cue · [relative motion](../../tables/entries/counterpoint-harmony.md) — Naming the intervals cannot identify which part moved by itself.
- Context · [part independence](../../tables/entries/musical-texture.md) — Tracking independent parts requires a way to follow each across time.

**Initial reading** · The interval list alone does not tell us which part held.

**Change one input** · The editor restores a line for each part with an explicit continuation of the upper pitch.

**Information available to the student** · interval labels → interval labels, part continuations. All other check inputs stay fixed.

**Revised reading** · The upper part can now be followed through the change.

Trace `held-part-initial` (incomplete) → `held-part-revised` (complete).

## Quiet attacks

**Can this trial compare the reliability of quiet attacks without pedal help?**

The same player uses the same target level in one room. Both instruments have their pedals up. The sheet gives an average level for the sounding notes and omits failed attacks.

| Competing reading | Initially | After the change |
|---|---|---|
| The record supports a comparison of how reliably notes speak. | rejected | selected |
| The sheet discards the failures needed for that comparison. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | pedals up | pedals up | pass (unchanged) |
| Cue | average level | outcome per attempt | fail → pass |

**Why these senses matter**

- Reference · [soft pedal design](../../tables/entries/piano-soft-control.md) — The trial excludes pedal assistance on both instruments.
- Cue · [attack comparison](../../tables/entries/piano-soft-control.md) — A mean of successes cannot count missing attacks.
- Context · [listening position](../../tables/entries/sound-audition.md) — The fixed listening position removes one possible difference in perceived sound.

**Initial reading** · The current summary leaves the failure rate unknown.

**Change one input** · The assistant supplies a complete log, including every attempted note that failed to sound.

**Information available to the student** · average level → average level, outcome per attempt. All other check inputs stay fixed.

**Revised reading** · The two failure rates can now be compared under the chosen conditions.

Trace `quiet-attacks-initial` (incomplete) → `quiet-attacks-revised` (complete).

## Altered degree

**Does this exercise supply enough information to choose di over ra?**

The worksheet specifies movable do with C as tonic. An arrow points to the black key between C and D without a written degree or accidental.

| Competing reading | Initially | After the change |
|---|---|---|
| The written information selects the raised tonic. | rejected | selected |
| The key alone leaves both spellings open. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | C as do | C as do | pass (unchanged) |
| Cue | keyboard location | raised do | fail → pass |

**Why these senses matter**

- Reference · [tonic assignment](../../tables/entries/chromatic-solfege.md) — The tonic is explicitly supplied.
- Cue · [chromatic alteration](../../tables/entries/chromatic-solfege.md) — Choosing di requires a raised tonic reading in this exercise.
- Context · [written pitch](../../tables/entries/instrument-transposition.md) — A written pitch can carry spelling information that is absent from an isolated sound.

**Initial reading** · The key locates the sound, leaving the degree unspecified.

**Change one input** · The teacher adds a C with a sharp sign to the label.

**Information available to the student** · keyboard location → keyboard location, raised do. All other check inputs stay fixed.

**Revised reading** · Use di for the stated spelling. The piano key has not changed.

Trace `altered-degree-initial` (incomplete) → `altered-degree-revised` (complete).

## Contour transposition

**Can the student verify a single transposition of a passage?**

A comparison lists the rise and fall of both lines over the same aligned events. A separate row records the exact signed pitch offset at each pair. Every offset is the same.

| Competing reading | Initially | After the change |
|---|---|---|
| The student can verify the fixed transposition. | selected | rejected |
| The record establishes only matching direction. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | same pitch directions | same pitch directions | pass (unchanged) |
| Cue | constant signed offset, matching directions | constant signed offset | pass → fail |

**Why these senses matter**

- Reference · [pitch direction](../../tables/entries/melodic-contour.md) — The two lines agree in direction over aligned events.
- Cue · [transposition offset](../../tables/entries/instrument-transposition.md) — Direction alone does not establish a single interval of displacement.
- Context · [tonic assignment](../../tables/entries/chromatic-solfege.md) — A change of tonic can preserve relative degrees while changing sounding pitches.

**Initial reading** · The offset row supplies the stronger check.

**Change one input** · The abridged worksheet retains only the direction arrows and removes all pitch values and offsets.

**Information available to the student** · constant signed offset, matching directions → matching directions. All other check inputs stay fixed.

**Revised reading** · The new page shows shared contour. It cannot establish a fixed transposition.

Trace `contour-transposition-initial` (complete) → `contour-transposition-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
