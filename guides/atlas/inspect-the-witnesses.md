# Who has to satisfy this sentence?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `inspect-the-witnesses`

**For whom** · An analyst checking the meaning of a quantified requirement against a small roster.

List the objects over which the claim ranges. Construct or inspect the witnesses that the chosen reading demands. Try an empty roster, a repeated name or two different witnesses when those would separate readings.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Domain | Domain inspected | matches | Domain named by the claim | — |
| Witnesses | Verified witness conditions | covers every item in | Conditions required by the reading | — |

**Where to stop** · A finite roster can decide a claim about that complete roster. Generalization beyond it requires further grounds. State whether distinct names actually identify distinct objects.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can this survey disprove the claim about all first-year students?](#survey-claim)

## Shared guide

**Can one guide take both tours?**

The only tours are morning and evening. Lin is the sole morning guide. Two other people cover the evening list.

| Competing reading | Initially | After the change |
|---|---|---|
| One guide can cover every listed tour. | rejected | selected |
| The tours have no common guide. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Domain | both tours | both tours | pass (unchanged) |
| Witnesses | morning | morning, evening | fail → pass |

**Why these senses matter**

- Domain · [choice ranges](../../tables/entries/quantifier-order.md) — The claim covers every tour on this roster.
- Witnesses · [common witness](../../tables/entries/quantifier-order.md) — The sole morning candidate must cover the evening as well.
- Context · [set membership](../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) — Set membership in both availability lists would identify a common guide.

**Initial reading** · The morning candidate lacks the second assignment.

**Change one input** · That guide adds the evening tour to the availability list.

**Verified witness conditions** · morning → morning, evening. All other check inputs stay fixed.

**Revised reading** · The same person now witnesses both assignments.

Trace `shared-guide-initial` (incomplete) → `shared-guide-revised` (complete).

## Late returns

**Does the compliance report establish that someone incurred a fine?**

The register covers all May returns. It shows no overdue return without a fine and no overdue return at all.

| Competing reading | Initially | After the change |
|---|---|---|
| The register supplies a fined overdue return. | rejected | selected |
| The compliance statement has no instance this month. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Domain | May returns | May returns | pass (unchanged) |
| Witnesses | no exceptions | no exceptions, overdue example | fail → pass |

**Why these senses matter**

- Domain · [universe of discourse](../../tables/entries/empty-restriction.md) — The rule and the existence claim refer to the same month.
- Witnesses · [existential import](../../tables/entries/empty-restriction.md) — A universal needs the first fact alone. The further existence claim also needs an actual overdue return.
- Context · [universal generalization](../../tables/entries/counterexamples-defeaters.md) — A universal generalization may hold even when its restriction selects nobody.

**Initial reading** · Every overdue return meets the rule in the empty case. No fine follows.

**Change one input** · A late May slip is recovered showing an overdue return with a recorded fine.

**Verified witness conditions** · no exceptions → no exceptions, overdue example. All other check inputs stay fixed.

**Revised reading** · The report now has an instance as well as no exceptions.

Trace `late-returns-initial` (incomplete) → `late-returns-revised` (complete).

## Petition witness

**Does the anonymous receipt establish that Lin signed?**

The committee has two members, Lin and Pat. A valid receipt says a committee member signed. It has no name or personal mark.

| Competing reading | Initially | After the change |
|---|---|---|
| Lin can be identified as a signer. | rejected | selected |
| Only an unnamed member is established. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Domain | committee | committee | pass (unchanged) |
| Witnesses | member signed | member signed, Lin identified | fail → pass |

**Why these senses matter**

- Domain · [witness range](../../tables/entries/existential-elimination.md) — The receipt limits its witness to the two members.
- Witnesses · [named identification](../../tables/entries/existential-elimination.md) — The existential premise alone cannot distinguish Lin from Pat.
- Context · [existential force](../../tables/entries/quantifier-scope.md) — An existential quantifier requires a qualifying instance without saying which member it is.

**Initial reading** · The receipt establishes a signer but leaves both names possible.

**Change one input** · A signed register connects this receipt number to Lin’s confirmed signature.

**Verified witness conditions** · member signed → member signed, Lin identified. All other check inputs stay fixed.

**Revised reading** · The register supplies the missing identification.

Trace `petition-witness-initial` (incomplete) → `petition-witness-revised` (complete).

## Unique winner

**Was there exactly one winner in the complete register?**

The register lists Dawn and Reed. Both entries qualify. The archivist can link Dawn and Reed to one individual using the society identity file.

| Competing reading | Initially | After the change |
|---|---|---|
| There is exactly one qualifying person. | selected | rejected |
| The names represent two winners. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Domain | registered people | registered people | pass (unchanged) |
| Witnesses | witness, same person | witness, same person | pass → fail |

**Why these senses matter**

- Domain · [candidate domain](../../tables/entries/unique-existence.md) — Different spellings can refer to one person.
- Witnesses · [uniqueness argument](../../tables/entries/unique-existence.md) — The entries provide existence. Identity supplies the at-most-one argument in this complete register.
- Context · [alias](../../tables/entries/identity-naming-classification-versioning.md) — An alias can create two entries for the same person.

**Initial reading** · Two names identify one winner.

**Change one input** · A correction distinguishes two society members with separate award records.

**Verified witness conditions** · witness, same person → witness, distinct people. All other check inputs stay fixed.

**Revised reading** · The complete register now provides a counterexample to uniqueness.

Trace `unique-winner-initial` (complete) → `unique-winner-revised` (incomplete).

## Survey claim

**Can this survey disprove the claim about all first-year students?**

The survey finds a respondent without library access. The target is every first-year student. The sample contains staff as well, and this respondent is a staff member outside that class.

| Competing reading | Initially | After the change |
|---|---|---|
| The respondent defeats the claim. | rejected | selected |
| The observation lies outside the claimed population. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Domain | staff only | first-year students | fail → pass |
| Witnesses | lacks access | lacks access | pass (unchanged) |

**Why these senses matter**

- Domain · [target population](../../tables/entries/sampling-generalization.md) — A counterexample must belong to the quantified population.
- Witnesses · [counterinstance](../../tables/entries/counterexamples-defeaters.md) — The documented absence is the required failure of the property.
- Context · [witness range](../../tables/entries/existential-elimination.md) — The witness to a denied universal must come from the specified domain.

**Initial reading** · This access gap matters, but the staff example cannot disprove the first-year claim.

**Change one input** · A separate survey response documents the same lack of access for an enrolled first-year student.

**Domain inspected** · staff only → first-year students. All other check inputs stay fixed.

**Revised reading** · That student suffices to disprove the universal without a representative sample.

Trace `survey-claim-initial` (incomplete) → `survey-claim-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
