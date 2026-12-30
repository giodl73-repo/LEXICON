# What is allowed to vary in this argument?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `keep-the-possibilities-straight`

**For whom** · A discussion leader testing a claim of impossibility.

Name the perspective or standard of possibility. List the commitments that must stay fixed. Test whether the proposed example belongs to that perspective without contradicting those commitments.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Standpoint | Standpoint used in the example | matches | Standpoint under discussion | — |
| Conflict | Changes made by the example | shares nothing with | Commitments that must stay fixed | — |

**Where to stop** · Ruling out a single combination leaves other accounts open. Specify the scope of any claim about necessity.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does a smaller motor supply an allowable counterexample?](#machine-counterfactual)

## Platform clock

**Is an early departure compatible with the passenger’s information?**

The passenger has only yesterday’s timetable. The proposed early train would depart today under a changed schedule. Today’s time is unknown to the passenger.

| Competing reading | Initially | After the change |
|---|---|---|
| An early departure is open on the passenger’s evidence. | selected | rejected |
| The passenger’s evidence already rules it out. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Standpoint | passenger information | passenger information | pass (unchanged) |
| Conflict | today’s schedule | yesterday’s timetable | pass → fail |

**Why these senses matter**

- Standpoint · [modal standard](../../tables/entries/modal-basis.md) — The question concerns what the passenger can exclude.
- Conflict · [fixed background](../../tables/entries/modal-basis.md) — A different departure today leaves the known old timetable intact.
- Context · [assumption](../../tables/entries/scenario-assumption-condition-case.md) — The available information supplies the assumptions for this possibility claim.

**Initial reading** · The passenger cannot rule out a change today.

**Change one input** · A verified notice reaches the passenger guaranteeing the old schedule still applies and excluding a departure before it.

**Commitments that must stay fixed** · yesterday’s timetable → yesterday’s timetable, today’s schedule. All other check inputs stay fixed.

**Revised reading** · The same early-departure scenario now contradicts information the passenger has.

Trace `platform-clock-initial` (complete) → `platform-clock-revised` (incomplete).

## Judge alias

**May the report attribute the name North to Jo’s own description of the judge?**

Jo calls the judge fair. The editor knows the judge signs poems as North. Jo’s notebook describes the judge without recognizing that name. The report promises Jo’s perspective.

| Competing reading | Initially | After the change |
|---|---|---|
| The substitution preserves what Jo knowingly described. | rejected | selected |
| The substitution imports the editor’s identification. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Standpoint | Jo’s own description | Jo’s own description | pass (unchanged) |
| Conflict | unrecognized alias | unrecognized alias | fail → pass |

**Why these senses matter**

- Standpoint · [report reading](../../tables/entries/belief-substitution.md) — The requirement concerns how Jo represents the judge.
- Conflict · [identification bridge](../../tables/entries/belief-substitution.md) — A substitute name must be one Jo recognizes as this person under the stipulated reporting policy.
- Context · [alias](../../tables/entries/identity-naming-classification-versioning.md) — An alias can be valid in a catalog without being known to Jo.

**Initial reading** · Introducing North as Jo’s own identification would exceed the notebook.

**Change one input** · A further page shows Jo explicitly identifying the judge as North and calling the judge fair under that name.

**Changes made by the example** · unrecognized alias → recognized alias. All other check inputs stay fixed.

**Revised reading** · Both the identification and the assessment are now grounded in Jo’s own account.

Trace `judge-alias-initial` (incomplete) → `judge-alias-revised` (complete).

## Silent bell

**Is silence a coherent alternative under this story’s account of power?**

The story allows any consistent course of events that keeps the seer infallible and Monday’s exact knowledge fixed. The alternative changes the bell and changes the known proposition to silence.

| Competing reading | Initially | After the change |
|---|---|---|
| This alternative is allowed under the stated account. | rejected | selected |
| The alternative changes a fact the account fixes. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Standpoint | consistent histories | consistent histories | pass (unchanged) |
| Conflict | bell outcome, Monday content | infallibility, Monday content | fail → pass |

**Why these senses matter**

- Standpoint · [power range](../../tables/entries/foreknowledge-power.md) — The story treats a candidate history as the object of the ability claim.
- Conflict · [past fixity](../../tables/entries/foreknowledge-power.md) — Changing what was known avoids error but violates the stipulated fixed past.
- Context · [formal consistency](../../tables/entries/consistency-contradiction-satisfiability-completeness.md) — Consistency alone does not determine which earlier facts the story requires.

**Initial reading** · The alternative protects truth at the expense of a fixed past proposition.

**Change one input** · The author revises the story to require only infallibility across alternative histories. What was known may track the act.

**Commitments that must stay fixed** · infallibility, Monday content → infallibility. All other check inputs stay fixed.

**Revised reading** · Silence with prior knowledge of silence is coherent on that account. This leaves the stronger account disputed.

Trace `silent-bell-initial` (incomplete) → `silent-bell-revised` (complete).

## Machine counterfactual

**Does a smaller motor supply an allowable counterexample?**

A thought experiment asks whether the same machine could finish earlier by changing only the schedule. An example predicts earlier completion after replacing the motor and changing the schedule.

| Competing reading | Initially | After the change |
|---|---|---|
| The example isolates the effect of rescheduling. | rejected | selected |
| It changes an excluded part of the setup. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Standpoint | earlier finish | earlier finish | pass (unchanged) |
| Conflict | motor, schedule | motor, workload | fail → pass |

**Why these senses matter**

- Standpoint · [counterfactual consequent](../../tables/entries/counterfactual-dependence.md) — The predicted consequence is the one the experiment asks about.
- Conflict · [permitted variation](../../tables/entries/thought-experiment-idealization.md) — The motor and workload are fixed in the stated variation.
- Context · [fixed background](../../tables/entries/modal-basis.md) — The relevant alternatives preserve the background specified in the question.

**Initial reading** · The earlier finish cannot be credited to the schedule alone.

**Change one input** · A second run changes only the schedule and retains the original motor, workload and earlier finish.

**Changes made by the example** · motor, schedule → schedule. All other check inputs stay fixed.

**Revised reading** · That run supplies the required comparison for this setup.

Trace `machine-counterfactual-initial` (incomplete) → `machine-counterfactual-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
