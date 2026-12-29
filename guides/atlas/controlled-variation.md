# What did the comparison actually vary?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `controlled-variation`

**For whom** · A reader auditing an experiment, replication or imagined test.

List the conditions that must remain invariant for this claim. Separately list the differences allowed by the proposed test. Reject a comparison if a required control has no support or an extra change opens a rival explanation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Fixed | Verified controls | covers every item in | Controls the contrast requires | — |
| Changes | Observed differences | shares nothing with | Differences that would spoil this test | — |

**Where to stop** · An inventory of controls cannot prove there are no hidden causes. A replication can be faithful even when its estimate changes. A thought experiment only tests the stated premises.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Cards in envelopes

**Did alternating class activities isolate the effect of the activity?**

Each class drew a sealed activity card after registering. The same task and scoring guide were used. An observer says one teacher saw the next assignment and rearranged the roster before drawing a card.

| Competing reading | Initially | After the change |
|---|---|---|
| The sealed draw kept assignment hidden until enrollment was fixed. | unresolved | selected |
| Advance knowledge changed who entered a class. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Fixed | common task, common scoring | common task, common scoring | pass (unchanged) |
| Changes | activity, roster revision | roster revision, scoring change | fail → pass |

**Why these senses matter**

- Fixed · [enrollment commitment](../../tables/entries/random-allocation.md) — Outcome controls are documented separately from the time of enrollment.
- Changes · [allocation concealment](../../tables/entries/random-allocation.md) — A revised roster opens a selection route.
- Context · [experimental unit](../../tables/entries/experimental-comparison.md) — Students within a class share one card. Counting them as separate draws would overstate replication.
- Context · [control comparison](../../tables/entries/scenario-assumption-condition-case.md) — A controlled comparison requires comparable assignment as well as comparable scoring.

**Initial reading** · Check the register against the draw time. Equal scoring does not resolve selective assignment.

**Change one input** · A time-stamped register shows that all rosters were locked before the concealed random draw.

**Observed differences** · activity, roster revision → activity. All other check inputs stay fixed.

**Revised reading** · The documented contrast survives this objection. The class is the allocation unit, so uncertainty must still reflect clustering.

Trace `cards-in-envelopes-initial` (incomplete) → `cards-in-envelopes-revised` (complete).

## Repeating the trial

**Did the second workshop replicate the first color-matching task?**

A second team used new observers, the same sample cards and a matching protocol. Its report omits the lamp setting. The measured mismatch frequency doubled.

| Competing reading | Initially | After the change |
|---|---|---|
| The second run tests the original result. | unresolved | selected |
| A change of illumination may explain the difference. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Fixed | same cards | same cards, same lighting | fail → pass |
| Changes | new observers | different matching task | pass (unchanged) |

**Why these senses matter**

- Fixed · [protocol fidelity](../../tables/entries/replication-reproducibility.md) — The protocol treats lighting as a controlled condition.
- Changes · [comparison condition](../../tables/entries/experimental-comparison.md) — Fresh observers are intentional for this replication.

**Initial reading** · Classify fidelity as incomplete. Retrieve the light log before attributing the difference to sampling.

**Change one input** · An instrument log confirms the original lamp setting for every trial.

**Verified controls** · same cards → same cards, same lighting. All other check inputs stay fixed.

**Revised reading** · The replication meets the listed controls. Compare uncertainty and observer populations before declaring the results incompatible.

Trace `repeating-the-trial-initial` (incomplete) → `repeating-the-trial-revised` (complete).

## Counterexample room

**Does the second imagined room defeat the claim that every open route is usable?**

Two hypothetical rooms have identical paths. Both doors stand open. Only the second room adds a step that the stipulated cart cannot cross. The claim concerns all carts of that design.

| Competing reading | Initially | After the change |
|---|---|---|
| The open but impassable route refutes the universal claim. | selected | rejected |
| A difference outside the permitted variation invalidates the example. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Fixed | same cart, open door | same cart, open door | pass (unchanged) |
| Changes | step | closed door, different cart | pass → fail |

**Why these senses matter**

- Fixed · [idealizing assumption](../../tables/entries/thought-experiment-idealization.md) — The example keeps the stated antecedent true.
- Changes · [counterinstance](../../tables/entries/counterexamples-defeaters.md) — The step is an allowed variation of the path.
- Context · [verbal dispute](../../tables/entries/conceptual-dispute.md) — If open already means traversable to one party, settle the wording before testing the claim.
- Context · [refutation](../../tables/entries/validity-soundness-proof-demonstration-refutation.md) — One instance refutes the universal only if it satisfies the antecedent while failing the conclusion.

**Initial reading** · Under the stipulated open door, one unusable route defeats the universal. Check whether openness means unlatched or already traversable.

**Change one input** · Revise the second room so its door is shut throughout the attempted crossing.

**Observed differences** · step → step, closed door. All other check inputs stay fixed.

**Revised reading** · With the door shut, the example no longer meets the premise. It stops being a counterexample without proving the original rule.

Trace `counterexample-room-initial` (complete) → `counterexample-room-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
