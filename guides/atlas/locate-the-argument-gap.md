# Which step takes the argument too far?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-the-argument-gap`

**For whom** · A discussion moderator checking whether a conclusion is supported by the reasons given.

Reconstruct the intervening claims in their strongest plausible form. Check every needed transition. Identify any stated exception or shift that blocks this route to the conclusion.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Links | Transitions with support | covers every item in | Transitions needed | — |
| Blockers | Features found on review | shares nothing with | Features that defeat this route | — |

**Where to stop** · Finding a gap defeats the offered route. The conclusion may have independent support. A short argument may also omit a premise its audience has good reason to accept.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Guest passes

**Does the written process support this slide into permanent entry?**

A guest pass triggers automatic renewal. Three renewals trigger membership. A separate rule cancels the pass after its first renewal.

| Competing reading | Initially | After the change |
|---|---|---|
| The documented chain carries a pass through to membership. | rejected | selected |
| An intervening rule stops this chain. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Links | pass to renewal, renewals to membership | pass to renewal, renewals to membership | pass (unchanged) |
| Blockers | first renewal cap | first renewal cap | fail → pass |

**Why these senses matter**

- Links · [slope transition](../../tables/entries/slippery-slope.md) — Both automatic transitions appear in the written procedure.
- Blockers · [stopping rule](../../tables/entries/slippery-slope.md) — The cap prevents reaching the third renewal.
- Context · [causal mechanism](../../tables/entries/causal-reasoning.md) — The causal route depends on what the system actually permits at each step.

**Initial reading** · The cap breaks the sequence before conversion.

**Change one input** · The board repeals the cap and confirms that no other intervention stops automatic renewal in this example.

**Features found on review** · first renewal cap → none found. All other check inputs stay fixed.

**Revised reading** · The warning now has a specified mechanism all the way to membership.

Trace `guest-passes-initial` (incomplete) → `guest-passes-revised` (complete).

## Small meeting

**Does the club’s definition permit the one-person step all the way through?**

The proposed sequence goes from seven through ten attendees. An eight-person meeting is small. Under the current rules small means fewer than ten.

| Competing reading | Initially | After the change |
|---|---|---|
| The rule preserves smallness at each proposed step. | rejected | selected |
| The sequence crosses the definition’s boundary. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Links | seven to eight, eight to nine | seven to eight, eight to nine, nine to ten | fail → pass |
| Blockers | none found | change of definition mid-series | pass (unchanged) |

**Why these senses matter**

- Links · [tolerance step](../../tables/entries/sorites-chain.md) — The induction needs all three transitions.
- Blockers · [step iteration](../../tables/entries/sorites-chain.md) — A single stable definition is required throughout the sequence.
- Context · [precisification](../../tables/entries/ambiguity-vagueness.md) — A chosen cutoff can sharpen a vague term for a specific decision.

**Initial reading** · The last step fails under the current definition.

**Change one input** · The club instead defines small as fewer than eleven for the entire exercise.

**Transitions with support** · seven to eight, eight to nine → seven to eight, eight to nine, nine to ten. All other check inputs stay fixed.

**Revised reading** · The limited chain now works through ten. The next step would still fail.

Trace `small-meeting-initial` (incomplete) → `small-meeting-revised` (complete).

## Free lecture

**Does the flyer support the claim that the talk has no content restrictions?**

The flyer calls the event free. Its explanatory note says there is no ticket charge. The conclusion uses free to mean the absence of content restrictions.

| Competing reading | Initially | After the change |
|---|---|---|
| The same meaning supports the conclusion throughout. | rejected | selected |
| The argument trades on two senses of free. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Links | flyer wording, conclusion wording | flyer wording, conclusion wording | pass (unchanged) |
| Blockers | price to permission | price to permission | fail → pass |

**Why these senses matter**

- Links · [bridging expression](../../tables/entries/equivocation-argument.md) — The same expression occurs in the offered premise and the inference.
- Blockers · [sense switch](../../tables/entries/equivocation-argument.md) — An unlicensed move from cost to permission breaks the route.
- Context · [verbal dispute](../../tables/entries/conceptual-dispute.md) — A verbal clarification can reveal a remaining substantive question.

**Initial reading** · The price promise cannot establish editorial freedom.

**Change one input** · The organizer replaces the price gloss with an explicit statement that free here means no content restrictions.

**Features found on review** · price to permission → consistent permission sense. All other check inputs stay fixed.

**Revised reading** · The revised wording now directly supports the narrow claim about content.

Trace `free-lecture-initial` (incomplete) → `free-lecture-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
