# Which change matters to this moral assessment?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `isolate-the-moral-difference`

**For whom** · A reader comparing two accounts of the same troublesome choice.

State the basis of the proposed judgment. Hold the relevant background fixed, identify what actually differs, and ask whether that difference is the one invoked by the argument.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Constant | Conditions shared in the comparison | covers every item in | Conditions that must be held fixed | — |
| Difference | Change established by the record | matches | Change the argument relies on | — |

**Where to stop** · A matched comparison isolates a consideration. A verdict about what someone ought to do may depend on other duties, costs and disputed principles.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the audit isolate the effect of a different lottery result?](#fair-comparison)

## Noisy cart

**Is the noise a means of clearing the foyer in the second plan?**

Both crews intend to clear the foyer and expect the same noise. The first relies on ushers. The second plan says the crowd will follow the ushers even if the cart is silent.

| Competing reading | Initially | After the change |
|---|---|---|
| The second plan changes noise from a side effect to a means. | rejected | selected |
| Both plans can operate without the noise. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Constant | clear foyer, noise expected | clear foyer, noise expected | pass (unchanged) |
| Difference | incidental | used to move crowd | fail → pass |

**Why these senses matter**

- Constant · [intended end](../../tables/entries/intended-side-effect.md) — Keep the goal and expectation fixed while comparing the plans.
- Difference · [means test](../../tables/entries/intended-side-effect.md) — Only reliance on the sound distinguishes its intended role.
- Context · [intention in action](../../tables/entries/motive-desire-intention-rationale.md) — Intention in action concerns the plan the crew actually pursues.

**Initial reading** · The second plan can succeed without sound just as the first can.

**Change one input** · A revised plan withdraws the ushers and directs the crew to use the noise to make the crowd move.

**Change established by the record** · incidental → used to move crowd. All other check inputs stay fixed.

**Revised reading** · Noise now performs work in the intended route. The plan’s permissibility still needs assessment.

Trace `noisy-cart-initial` (incomplete) → `noisy-cart-revised` (complete).

## Missed proof

**Does the comparison isolate luck in the outcome?**

Both editors have the same information and omit the same review. One inherited file has a damaging typo. Only that editor is blamed more severely.

| Competing reading | Initially | After the change |
|---|---|---|
| The contrast isolates an outcome beyond their control. | selected | rejected |
| The comparison differs in a relevant feature of their conduct. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Constant | equal care, equal information | equal care, equal information | pass → fail |
| Difference | inherited error | inherited error | pass (unchanged) |

**Why these senses matter**

- Constant · [choice parity](../../tables/entries/moral-luck.md) — The proposed argument requires matching what each editor knew and did.
- Difference · [uncontrolled outcome](../../tables/entries/moral-luck.md) — An unseen pre-existing error differs independently of the identical omissions.
- Context · [situational constraint](../../tables/entries/attribution-bias.md) — Situational constraints can make outwardly similar conduct unequal.

**Initial reading** · The example poses the question of resultant luck without settling the right level of blame.

**Change one input** · A log shows one editor performed a partial review while the other skipped it entirely.

**Conditions shared in the comparison** · equal care, equal information → equal information. All other check inputs stay fixed.

**Revised reading** · Different care now competes with luck as an explanation of the judgment.

Trace `missed-proof-initial` (complete) → `missed-proof-revised` (incomplete).

## Extra tour

**Does the extra tour go beyond duty on this club’s account?**

The club values the extra help. It treats every personal promise as binding and otherwise permits leaving after the first tour. The guide’s booking message is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The extra tour is good and optional. | unresolved | rejected |
| A promise already makes it required. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Constant | helps visitors, approved purpose | helps visitors, approved purpose | pass (unchanged) |
| Difference | **unknown** | may decline | unresolved → fail |

**Why these senses matter**

- Constant · [positive worth](../../tables/entries/beyond-duty.md) — Both interpretations grant that the delayed visitors benefit.
- Difference · [omission permission](../../tables/entries/beyond-duty.md) — A promise would remove permission to decline on this account.
- Context · [deontic permission](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — Permission to perform an act differs from permission to omit it.

**Initial reading** · Whether there was a promise remains decisive.

**Change one input** · The booking message explicitly promises a second tour to the delayed group.

**Change established by the record** · **unknown** → must repeat. All other check inputs stay fixed.

**Revised reading** · The tour fulfills a duty under the stipulated account even though the help is valuable.

Trace `extra-tour-initial` (incomplete) → `extra-tour-revised` (incomplete).

## Fair comparison

**Does the audit isolate the effect of a different lottery result?**

Two clubs use the same draw procedure with identical ticket counts and prizes. The auditor claims that a chance difference in who won explains different turnout at the celebration.

| Competing reading | Initially | After the change |
|---|---|---|
| The records show the proposed difference in winners under a common mechanism. | selected | rejected |
| The records lack that contrast. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Constant | same draw, same ticket count, same prizes | same draw, same ticket count, same prizes | pass (unchanged) |
| Difference | different winners | different winners | pass → fail |

**Why these senses matter**

- Constant · [causal mechanism](../../tables/entries/causal-reasoning.md) — The mechanism of assignment must stay comparable across the clubs.
- Difference · [counterfactual consequent](../../tables/entries/counterfactual-dependence.md) — The counterfactual story turns on replacing one winner with another.
- Context · [uncontrolled outcome](../../tables/entries/moral-luck.md) — A chance result can change later events while the selection rule stays fixed.

**Initial reading** · The proposed contrast exists. A causal effect on turnout would need more evidence.

**Change one input** · The winner lists resolve two different nicknames to one person.

**Change established by the record** · different winners → same winner. All other check inputs stay fixed.

**Revised reading** · There is no change of winner to support the proposed explanation.

Trace `fair-comparison-initial` (complete) → `fair-comparison-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
