# Did the new way of reading preserve the skill we care about?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `check-the-reading-tradeoff`

**For whom** · A learner evaluating a claim about faster or easier reading.

Choose an outcome test matched to the purpose of reading. Compare performance under both strategies against a declared minimum, then check that the comparison uses material with the relevant demands.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Retention | Correct on the agreed probe | is at least | Minimum under the stated criterion | correct responses |
| Demand | Probe actually used | matches | Probe needed for the claim | — |

**Where to stop** · A successful trial for skimming cannot establish deep comprehension. Distinguish support for an observed performance from an explanation of the underlying process.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the delayed history check show that students could use the timeline?](#retrieval-exam)

## Faster outlines

**Did repeating a syllable while reading preserve the required inferences?**

A learner normally gets eight of ten inference questions right. The comparison requires at least eight on matched passages. During the competing speech task the learner finishes sooner and answers six correctly.

| Competing reading | Initially | After the change |
|---|---|---|
| The faster trial preserves the required performance. | rejected | selected |
| The faster trial falls short on understanding. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Retention | 6 | 8 | fail → pass |
| Demand | inferences during repetition | inferences during repetition | pass (unchanged) |

**Why these senses matter**

- Retention · [comprehension probe](../../tables/entries/inner-speech-reading.md) — The criterion retains the learner’s ordinary score on this ten-item check.
- Demand · [suppression task](../../tables/entries/inner-speech-reading.md) — The trial must ask for inferences while the competing syllable task is in force.
- Context · [dual task cost](../../tables/entries/divided-attention.md) — A second activity can consume resources even when it changes the experience of reading.

**Initial reading** · A time saving came with two fewer correct inferences.

**Change one input** · A new matched passage under the same faster procedure yields eight correct inferences.

**Correct on the agreed probe** · 6 → 8. All other check inputs stay fixed.

**Revised reading** · This trial meets the local criterion. The two scores together call for replication before changing habits.

Trace `faster-outlines-initial` (incomplete) → `faster-outlines-revised` (complete).

## Pronoun repair

**Does the no-return display preserve reference tracking?**

Readers who could move back answered nine of ten reference questions correctly. The restricted trial also reports nine correct. The instrument log has no labels for the second quiz.

| Competing reading | Initially | After the change |
|---|---|---|
| The restricted trial meets the reference-tracking target. | unresolved | rejected |
| The recorded score concerns a different task. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Retention | 9 | 9 | pass (unchanged) |
| Demand | **unknown** | pronoun reference | unresolved → fail |

**Why these senses matter**

- Retention · [rereading benefit](../../tables/entries/reading-eye-movements.md) — The predeclared floor equals the unrestricted score on this ten-item test.
- Demand · [return context](../../tables/entries/reading-eye-movements.md) — The task must require resolving the ambiguous link that could prompt rereading.
- Context · [selection evidence](../../tables/entries/selective-attention.md) — Eye movements offer evidence about selection, with task performance needed for interpretation.

**Initial reading** · The raw score meets the floor but its meaning is uncertain.

**Change one input** · The second quiz asks for paragraph topics only.

**Probe actually used** · **unknown** → topic recognition. All other check inputs stay fixed.

**Revised reading** · A topic score cannot establish preserved reference tracking.

Trace `pronoun-repair-initial` (incomplete) → `pronoun-repair-revised` (incomplete).

## New labels

**Does the lesson meet the class criterion for unfamiliar spellings?**

The teacher requires seven acceptable pronunciations in ten unfamiliar combinations. A pupil gives eight accepted responses on ten familiar cards.

| Competing reading | Initially | After the change |
|---|---|---|
| The score meets the new-item criterion. | rejected | selected |
| The pupil has supplied a practice score only. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Retention | 8 | 7 | pass (unchanged) |
| Demand | practiced cards | unfamiliar strings | fail → pass |

**Why these senses matter**

- Retention · [decoding score](../../tables/entries/word-decoding.md) — The count exceeds the declared floor for an appropriate set.
- Demand · [novel string](../../tables/entries/word-decoding.md) — The scoring set must rule out exact item repetition.
- Context · [target task](../../tables/entries/learning-transfer.md) — The transfer target is a new combination of the taught patterns.

**Initial reading** · The score clears the number but misses the intended task.

**Change one input** · The teacher administers a matched set of ten unseen strings and records the same eight accepted responses.

**Probe actually used** · practiced cards → unfamiliar strings. All other check inputs stay fixed.

**Revised reading** · This new score meets the stated criterion for transfer to these spellings.

Trace `new-labels-initial` (incomplete) → `new-labels-revised` (complete).

## Retrieval exam

**Did the delayed history check show that students could use the timeline?**

The department asks for eight correct judgments on ten new event-order problems after a week. A group scores seven on that exact delayed task.

| Competing reading | Initially | After the change |
|---|---|---|
| The class result meets the delayed-use criterion. | rejected | selected |
| The class falls short on the agreed task. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Retention | 7 | 8 | fail → pass |
| Demand | new ordering problems | new ordering problems | pass (unchanged) |

**Why these senses matter**

- Retention · [retention check](../../tables/entries/retrieval-practice.md) — The delayed retention check must meet the department’s eight-item floor.
- Demand · [assessment demand](../../tables/entries/curriculum-alignment.md) — The assessment asks students to order events they have not practiced in this arrangement.
- Context · [route comparison](../../tables/entries/word-decoding.md) — A different error pattern across tasks can help distinguish recall of familiar wording from application.

**Initial reading** · The assessment fits the aim. Seven correct still falls below the target.

**Change one input** · A second scorer applies the recorded rule for simultaneous events and awards one previously missed answer.

**Correct on the agreed probe** · 7 → 8. All other check inputs stay fixed.

**Revised reading** · Eight correct meets the local criterion after the scoring correction.

Trace `retrieval-exam-initial` (incomplete) → `retrieval-exam-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
