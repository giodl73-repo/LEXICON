# How much can a small story establish?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-the-lesson`

**For whom** · A teacher comparing a proposed lesson with the story used to teach it.

Identify the claim the story is supposed to support. Locate the feature that connects events to that claim, then check whether the proposed use exceeds what an example can show.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Connection | Links supplied by the passage | includes | Connection needed by the claim | — |
| Reach | Use made of the example | matches | Use warranted here | — |

**Where to stop** · The checks distinguish an illustration, an attributed teaching and an inference. They cannot decide whether a reader should accept the teaching.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can one odd example refute the claim that every listed size is even?](#single-square)

## Borrowed lantern

**Does the student's use of the lantern story fit its evidence?**

A traveler lends a lantern and is helped home the following week. The speaker explicitly compares the exchanged help with a neighbor's favor. A student cites it as proof that favors always come back.

| Competing reading | Initially | After the change |
|---|---|---|
| The student's claim stays within the comparison. | rejected | selected |
| The student generalizes beyond the story. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Connection | returned help, neighbors | returned help | pass (unchanged) |
| Reach | universal guarantee | illustration | fail → pass |

**Why these senses matter**

- Connection · [parable bridge](../../tables/entries/parable-comparison.md) — The exchange is the point that can carry across.
- Reach · [parable application](../../tables/entries/parable-comparison.md) — One narrated return can illustrate reciprocity without guaranteeing it.
- Context · [relevance bridge](../../tables/entries/argument-by-analogy.md) — A relevant similarity supports only the feature being compared.

**Initial reading** · The connection is explicit. The guarantee outruns a single story.

**Change one input** · The student recasts the claim as an illustration of one way neighbors can return help.

**Use made of the example** · universal guarantee → illustration. All other check inputs stay fixed.

**Revised reading** · The narrower reading fits the story. A general obligation would still need argument.

Trace `borrowed-lantern-initial` (incomplete) → `borrowed-lantern-revised` (complete).

## Margin fox

**May the class call thrift the narrator's explicit lesson?**

A fox stores grain and survives a storm. An unsigned note in the margin praises thrift. The class wants to identify an explicit teaching in the narrator's voice.

| Competing reading | Initially | After the change |
|---|---|---|
| The wording can be attributed to the narrator. | rejected | selected |
| The margin leaves the teaching's source open. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Connection | margin | narrator attribution | fail → pass |
| Reach | stated lesson | stated lesson | pass (unchanged) |

**Why these senses matter**

- Connection · [moral voice](../../tables/entries/fable-moral.md) — The lesson needs an attributable speaker.
- Reach · [moral scope](../../tables/entries/fable-moral.md) — The class is asking about an expressed teaching.
- Context · [framing attribution](../../tables/entries/literary-paratext.md) — The author of a framing addition can differ from the author of the story.

**Initial reading** · The plot suggests thrift. The margin alone cannot identify a narrator's statement.

**Change one input** · The first printing introduces the same words as the storyteller's concluding comment.

**Links supplied by the passage** · margin → margin, narrator attribution. All other check inputs stay fixed.

**Revised reading** · The attribution now supports the stated lesson in that version. Other readings remain possible.

Trace `margin-fox-initial` (incomplete) → `margin-fox-revised` (complete).

## Gate story

**Does the speaker use the broken gate as a warning?**

A speech links a neglected hinge to a broken gate and ends by urging prompt upkeep. The speaker introduces the failure as something to avoid.

| Competing reading | Initially | After the change |
|---|---|---|
| The example functions as a warning. | selected | rejected |
| The example is offered for imitation. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Connection | closing appeal, neglected hinge | closing appeal | pass (unchanged) |
| Reach | warning | warning | pass → fail |

**Why these senses matter**

- Connection · [exemplum link](../../tables/entries/rhetorical-exemplum.md) — The return to the audience links the story to the appeal.
- Reach · [exemplum function](../../tables/entries/rhetorical-exemplum.md) — The use concerns what listeners should avoid.
- Context · [induction](../../tables/entries/inference-deduction-induction-abduction-analogy.md) — A lesson can be illustrated without estimating frequency from a sample.

**Initial reading** · The closing appeal turns the incident into a warning.

**Change one input** · A fuller text identifies the example to follow as the apprentice's prompt repair after the break.

**Use made of the example** · warning → model. All other check inputs stay fixed.

**Revised reading** · The episode is now framed as a model of response. Neglect still explains the damage.

Trace `gate-story-initial` (complete) → `gate-story-revised` (incomplete).

## Single square

**Can one odd example refute the claim that every listed size is even?**

A chart claims every size in a registry is even. A critic offers a verified odd size from another registry and claims it proves most sizes here are odd.

| Competing reading | Initially | After the change |
|---|---|---|
| The challenge supplies a valid counterexample with a justified conclusion. | rejected | rejected |
| The challenge overreaches. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Connection | odd value | member of this registry | fail → pass |
| Reach | majority odd | universal defeated | fail (unchanged) |

**Why these senses matter**

- Connection · [refutation](../../tables/entries/validity-soundness-proof-demonstration-refutation.md) — A refutation must meet the conditions of the original claim.
- Reach · [deduction](../../tables/entries/inference-deduction-induction-abduction-analogy.md) — One counterexample defeats a universal without establishing a majority.
- Context · [parable application](../../tables/entries/parable-comparison.md) — The scope of an application can be narrower than a proposed lesson.

**Initial reading** · The example is outside the registry and the conclusion also goes too far.

**Change one input** · A matched registration number confirms the odd size also occurs in this registry.

**Links supplied by the passage** · odd value → odd value, member of this registry. All other check inputs stay fixed.

**Revised reading** · The universal is refuted. The majority claim still lacks a count.

Trace `single-square-initial` (incomplete) → `single-square-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
