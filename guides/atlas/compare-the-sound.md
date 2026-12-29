# Which part of the sound has changed?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-the-sound`

**For whom** · A listening teacher checking a student's description of two performances.

Name the audible feature the comparison concerns. Check for a direct observation of that feature, then exclude specified differences that would confound the particular comparison.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Feature | Features documented | includes | Feature under comparison | — |
| Confounds | Other changes | shares nothing with | Changes excluded by the exercise | — |

**Where to stop** · A listening report concerns this demonstration. Explaining the cause or generalizing across listeners requires additional evidence.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Do both performances meet the critic's conditions for comparing an entrance?](#same-directions)

## Reed pair

**Did the demonstration isolate the difference in tone color?**

A listener calls the second sound grainier. The two examples match in pitch. The second sounds louder. The exercise requires matched pitch and loudness.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison meets the listening control. | rejected | selected |
| Loudness remains an alternative explanation. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Feature | grain | grain | pass (unchanged) |
| Confounds | loudness | pitch, loudness | fail → pass |

**Why these senses matter**

- Feature · [timbre description](../../tables/entries/timbre.md) — The listener names a texture of sound.
- Confounds · [timbre control](../../tables/entries/timbre.md) — Either difference would weaken this test of timbre.
- Context · [auditory impression](../../tables/entries/sound-audition.md) — The report belongs to this listening comparison.

**Initial reading** · Grain was reported, but the two sounds also differed in loudness.

**Change one input** · On a matched replay the listener still reports grain and hears no difference in pitch or loudness.

**Other changes** · loudness → none found. All other check inputs stay fixed.

**Revised reading** · The matched demonstration supports a timbre contrast for this listener.

Trace `reed-pair-initial` (incomplete) → `reed-pair-revised` (complete).

## Two flutes

**Did the tutor compare two registers on one flute?**

The tutor marks lower and upper regions in a class chart. The recording log names the same flute and the same player. The room changed.

| Competing reading | Initially | After the change |
|---|---|---|
| The demonstration keeps the instrument and player fixed. | selected | rejected |
| The register change accompanies a change of instrument. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Feature | upper and lower | upper and lower | pass (unchanged) |
| Confounds | room | instrument, player | pass → fail |

**Why these senses matter**

- Feature · [register region](../../tables/entries/instrumental-register.md) — The chart identifies two regions.
- Confounds · [register comparison](../../tables/entries/instrumental-register.md) — The exercise controls the performer and instrument, leaving the room outside its claim.
- Context · [performing forces](../../tables/entries/performance-arrangement.md) — Instrumentation fixes which sound source a register belongs to.

**Initial reading** · The records satisfy the narrow exercise. Acoustics still vary.

**Change one input** · The second session log names a different flute as well as another room.

**Other changes** · room → room, instrument. All other check inputs stay fixed.

**Revised reading** · The chart still distinguishes regions. This recording cannot isolate the move on a single instrument.

Trace `two-flutes-initial` (complete) → `two-flutes-revised` (incomplete).

## Extra desk

**Does the new desk add an independent strand here?**

The rehearsal note lists an extra desk and a louder passage. The exercise needs a distinct movement and excludes exact doubling. No doubling is recorded.

| Competing reading | Initially | After the change |
|---|---|---|
| The note demonstrates an independent strand. | rejected | selected |
| The extra desk alone leaves the claim open. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Feature | loudness, extra desk | distinct movement | fail → pass |
| Confounds | loudness | exact doubling | pass (unchanged) |

**Why these senses matter**

- Feature · [part independence](../../tables/entries/musical-texture.md) — Independence requires something audible beyond headcount.
- Confounds · [doubling](../../tables/entries/musical-texture.md) — An exact double would reinforce the original part.
- Context · [ensemble coordination](../../tables/entries/improvisation-convention.md) — Coordination can include either shared or independent movement.

**Initial reading** · The note establishes a larger ensemble. It says too little about the added part.

**Change one input** · A listening note follows the new desk moving separately while the original strand continues.

**Features documented** · loudness, extra desk → loudness, extra desk, distinct movement. All other check inputs stay fixed.

**Revised reading** · The two movements establish a second strand in this span.

Trace `extra-desk-initial` (incomplete) → `extra-desk-revised` (complete).

## Same directions

**Do both performances meet the critic's conditions for comparing an entrance?**

Two actors perform the same entrance from two editions that give exactly the same entrance direction. The sets are different. The critic allows a different set but originally requires the same edition.

| Competing reading | Initially | After the change |
|---|---|---|
| The variations are allowed by the critic's comparison. | rejected | selected |
| The edition change falls outside the brief. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Feature | entrance direction, script | entrance direction | pass (unchanged) |
| Confounds | set, edition | edition | fail → pass |

**Why these senses matter**

- Feature · [notational specification](../../tables/entries/abstract-work-notational-specification-performance-instance-compliance-condition-autographic-allographic.md) — The direction must be identifiable in each specification.
- Confounds · [art performance](../../tables/entries/creation-authorship-performance-interpretation-reception.md) — The two events can vary in staging under the same text.
- Context · [register comparison](../../tables/entries/instrumental-register.md) — A comparison depends on what else changed with the feature of interest.

**Initial reading** · The entrance is identifiable, but the edition also changed.

**Change one input** · The critic now requires only identical wording of the entrance direction. A change of edition is allowed.

**Changes excluded by the exercise** · edition → changed wording. All other check inputs stay fixed.

**Revised reading** · The performances pass the narrower textual test. Differences elsewhere in the editions could still matter to a wider interpretation.

Trace `same-directions-initial` (incomplete) → `same-directions-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
