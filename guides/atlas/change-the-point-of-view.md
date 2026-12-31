# Are these two answers about the same thing?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `change-the-point-of-view`

**For whom** · An interviewer comparing two descriptions of a shared scene.

Hold the item fixed and identify what each speaker was asked to do. Compare the frames that give their answers meaning. A change in the task can produce different answers even if the speakers agree.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Anchor | Item or relation in the second task | matches | Item or relation in the first task | — |
| Frame | Frame in the second task | matches | Frame required for comparison | — |

**Where to stop** · A controlled comparison can establish a difference in these responses. It cannot turn a small sample into a claim about how speakers of a language perceive the world.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the second paint description use the viewing conditions the comparison requires?](#paint-label)
- [Can the two teams compare their ratings of the same performance under an equivalent rubric?](#two-ratings)

## One blue

**Do the two reports give comparable naming responses to chip 7?**

Both sessions use the same chip under the same light. The first asks for its name. The second report records a participant choosing it as the best blue.

| Competing reading | Initially | After the change |
|---|---|---|
| Both reports elicit a name for chip 7. | rejected | selected |
| The two answers come from different tasks. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | chip 7 | chip 7 | pass (unchanged) |
| Frame | best example | name the chip | fail → pass |

**Why these senses matter**

- Anchor · [color sample](../../tables/entries/color-naming.md) — The physical sample is held fixed.
- Frame · [naming prompt](../../tables/entries/color-naming.md) — Choosing a sample reverses the direction of the naming question.
- Context · [stimulus](../../tables/entries/perception-sensation-appearance-illusion-hallucination.md) — A common stimulus can enter two different judgments.

**Initial reading** · The second answer cannot stand in for a naming response.

**Change one input** · A second page supplies an answer to the same free naming question for chip 7. The comparison now uses that answer.

**Frame in the second task** · best example → name the chip. All other check inputs stay fixed.

**Revised reading** · The names are comparable under the stated conditions. A single response reveals little about the edges of the category.

Trace `one-blue-initial` (incomplete) → `one-blue-revised` (complete).

## At the back

**Do both speakers locate the basket using the bench's own back?**

Two descriptions use the bench as the landmark. The first points to the backrest. The second explicitly uses the side of the bench farthest from the speaker.

| Competing reading | Initially | After the change |
|---|---|---|
| The descriptions use the same intrinsic frame. | rejected | selected |
| The descriptions use different frames. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | bench | bench | pass (unchanged) |
| Frame | viewer axis | bench axis | fail → pass |

**Why these senses matter**

- Anchor · [spatial ground](../../tables/entries/spatial-language-frames.md) — The landmark is the same physical object.
- Frame · [intrinsic frame](../../tables/entries/spatial-language-frames.md) — The bench's own back and the far side from a viewer can diverge.
- Context · [reference frame](../../tables/entries/geometric-reference-structure.md) — Reference axes and the objects located along them are distinct.

**Initial reading** · The speakers may indicate the same spot for different reasons.

**Change one input** · In a follow-up the second speaker adopts the backrest as the reference and holds to it after moving around the bench.

**Frame in the second task** · viewer axis → bench axis. All other check inputs stay fixed.

**Revised reading** · Both descriptions now use an intrinsic direction. They could still disagree about distance.

Trace `at-the-back-initial` (incomplete) → `at-the-back-revised` (complete).

## Paint label

**Does the second paint description use the viewing conditions the comparison requires?**

Both viewers describe panel C under the gallery lights. The curator initially wants two accounts of this setting. The first report supplies the reference for the second.

| Competing reading | Initially | After the change |
|---|---|---|
| The second report has the requested setting. | selected | rejected |
| The requested viewing context is missing. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | panel C | panel C | pass (unchanged) |
| Frame | gallery lights | gallery lights | pass → fail |

**Why these senses matter**

- Anchor · [appearance](../../tables/entries/perception-sensation-appearance-illusion-hallucination.md) — The reports concern the same painted surface.
- Frame · [use context](../../tables/entries/meaning-reference-interpretation-use.md) — The words describe its appearance under this illumination.
- Context · [naming prompt](../../tables/entries/color-naming.md) — An elicited description has to be read with the task and conditions.

**Initial reading** · Comparing the reported appearances is reasonable under the documented setting.

**Change one input** · The research question changes. The second report must now supply a daylight description to pair with the first report under the gallery lights.

**Frame required for comparison** · gallery lights → window daylight. All other check inputs stay fixed.

**Revised reading** · The second report still describes the gallery lights. It cannot supply the newly requested contrast.

Trace `paint-label-initial` (complete) → `paint-label-revised` (incomplete).

## Two ratings

**Can the two teams compare their ratings of the same performance under an equivalent rubric?**

Both teams rate the same recording on five levels. The first rubric gives the top level for accuracy alone. The second also requires fluency.

| Competing reading | Initially | After the change |
|---|---|---|
| The scores use equivalent criteria for this comparison. | rejected | selected |
| The matching level count conceals a different standard. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | recording 4 | recording 4 | pass (unchanged) |
| Frame | accuracy and fluency | accuracy | fail → pass |

**Why these senses matter**

- Anchor · [evaluation scale](../../tables/entries/evaluation-measure-scale-criterion.md) — Both panels score the same recorded performance.
- Frame · [equivalence](../../tables/entries/similarity-difference-analogy-equivalence-match.md) — Equivalence depends on the meaning of the levels.
- Context · [naming extent](../../tables/entries/color-naming.md) — A label can apply to different sets of examples under different rules.

**Initial reading** · The top score has different conditions. The two ratings cannot be read as responses to a common standard.

**Change one input** · The second panel repeats the task with the first panel's rubric at all five levels.

**Frame in the second task** · accuracy and fluency → accuracy. All other check inputs stay fixed.

**Revised reading** · The repeated ratings share a scale and criteria. Agreement between the raters still has to be measured.

Trace `two-ratings-initial` (incomplete) → `two-ratings-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
