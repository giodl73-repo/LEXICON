# What kind of control did the person have?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-control-over-action`

**For whom** · A reader weighing a claim about freedom, pressure or a broken resolution.

Name the decision and the moment at which control is alleged. Establish whose judgment or intervention mattered and inspect the evidence for the particular account of control at issue.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Locus | Source of the decisive change | matches | Source required by the account | — |
| Support | Evidence about the choice | covers every item in | Conditions required for this interpretation | — |

**Where to stop** · The comparisons test a stated interpretation of agency. No single profile settles every theory of responsibility or freedom.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Was the clerk’s after-hours visit motivated by a duty?](#office-obligation)

## Hall program

**Does the program change meet this reasons-based account of freedom?**

In a deterministic story the pianist deliberately simplifies a piece for the hall. She owns the decision and would keep the original if the hall changed. The account requires her own responsive deliberation.

| Competing reading | Initially | After the change |
|---|---|---|
| The change meets the stated account. | selected | rejected |
| The change bypasses her control. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Locus | pianist | pianist | pass → fail |
| Support | responds to hall, deliberation | responds to hall, deliberation | pass (unchanged) |

**Why these senses matter**

- Locus · [agential source](../../tables/entries/compatibilist-agency.md) — The program is attributed to her own selection.
- Support · [reasons response](../../tables/entries/compatibilist-agency.md) — The process would respond to a reason the account treats as relevant.
- Context · [intention prospective](../../tables/entries/motive-desire-intention-rationale.md) — A prospective intention concerns the program she plans to perform.

**Initial reading** · The deliberation fits the proposed compatibilist account.

**Change one input** · A revised history shows that the manager alone made the change after receiving her deliberated recommendation to keep the piece.

**Source of the decisive change** · pianist → manager override. All other check inputs stay fixed.

**Revised reading** · The pianist still reasons about the hall, but her process no longer controls the program.

Trace `hall-program-initial` (complete) → `hall-program-revised` (incomplete).

## Rehearsal threat

**Did the club use a threat under the entitlement test?**

The director controls rehearsal hours. A member helps after being told that refusal costs an hour. The agreement granting the disputed hour has gone missing.

| Competing reading | Initially | After the change |
|---|---|---|
| Refusal would take away an hour already due. | unresolved | selected |
| The club merely offered an extra hour for helping. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Locus | director | director | pass (unchanged) |
| Support | **unknown** | hour already due | unresolved → pass |

**Why these senses matter**

- Locus · [proposal maker](../../tables/entries/coercive-proposal.md) — The proposer has control over the disputed allocation.
- Support · [coercion baseline](../../tables/entries/coercive-proposal.md) — The stated test compares the refusal outcome with the member’s entitlement.
- Context · [refusal](../../tables/entries/consent-assent-refusal-withdrawal-revocation.md) — The cost of refusing turns on what the member could keep without agreeing.

**Initial reading** · We know who applied pressure. The status of the hour is unsettled.

**Change one input** · A recovered agreement confirms the unconditional allocation before the request.

**Evidence about the choice** · **unknown** → hour already due. All other check inputs stay fixed.

**Revised reading** · Under this baseline the director threatened a loss below the entitlement.

Trace `rehearsal-threat-initial` (incomplete) → `rehearsal-threat-revised` (complete).

## Last scene

**Was staying for the final scene contrary to Mira’s own judgment?**

Mira decided yesterday to leave at six. At six she deliberately stayed, telling a friend she still thought leaving best.

| Competing reading | Initially | After the change |
|---|---|---|
| Mira intentionally acted against her current judgment. | selected | rejected |
| Her decision reflected a revised judgment. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Locus | Mira | Mira | pass (unchanged) |
| Support | leave best at six | leave best at six | pass → fail |

**Why these senses matter**

- Locus · [intentional departure](../../tables/entries/weakness-of-will.md) — The departure was under her control.
- Support · [current best judgment](../../tables/entries/weakness-of-will.md) — The comparison needs the judgment held while acting.
- Context · [avowed reason](../../tables/entries/rationalization-self-explanation.md) — The report records what she avowed then, subject to ordinary testimony limits.

**Initial reading** · The contemporaneous statement supports the akrasia reading.

**Change one input** · A recording corrects the report. She says the later train now makes staying the better choice.

**Evidence about the choice** · leave best at six → stay best at six. All other check inputs stay fixed.

**Revised reading** · Her earlier plan changed, but the action agrees with the judgment she expressed at six.

Trace `last-scene-initial` (complete) → `last-scene-revised` (incomplete).

## Office obligation

**Was the clerk’s after-hours visit motivated by a duty?**

A clerk says a duty to return the ledger brought him back. The written rota assigns no such duty to his shift. The account requires both a duty and motivation by it.

| Competing reading | Initially | After the change |
|---|---|---|
| The visit was motivated by an actual office obligation. | rejected | selected |
| The clerk acted on a mistaken sense of duty. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Locus | felt duty | felt duty | pass (unchanged) |
| Support | posted request | binding duty | fail → pass |

**Why these senses matter**

- Locus · [motive](../../tables/entries/motive-desire-intention-rationale.md) — The clerk reports an obligation as his reason for returning.
- Support · [deontic obligation](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — The office code distinguishes a binding assignment from a request for volunteers.
- Context · [coercion baseline](../../tables/entries/coercive-proposal.md) — An obligation can supply the baseline for what was already due.

**Initial reading** · The motive is recorded, yet the posted request alone supplies no obligation under this code.

**Change one input** · A standing ledger rule binding all closing clerks is recovered, independently of the rota.

**Evidence about the choice** · posted request → binding duty. All other check inputs stay fixed.

**Revised reading** · The action now has both the reported motive and an applicable duty.

Trace `office-obligation-initial` (incomplete) → `office-obligation-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
