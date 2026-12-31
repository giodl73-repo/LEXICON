# Did this event actually produce the claimed public consequence?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-an-institutional-decision`

**For whom** · A reader checking a description of an official act, an election contact or a border arrangement.

Identify the actor and the exact consequence at issue. Establish the steps shown in the record and ask what could interrupt the proposed inference. Record the limited finding when the chain ends.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Steps | Steps or provisions documented | covers every item in | Steps the claim depends on | — |
| Interruption | Potential interruptions present | shares nothing with | Interruptions that defeat this particular inference | — |

**Where to stop** · The recipe checks a specified procedure or historical account. It does not issue a legal determination or infer intent from a person’s identity.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the regional board have authority to take this vote?](#delegated-board)

## Two chambers

**Did this veto prevent enactment after both chambers reconsidered?**

A federal bill was timely returned to its chamber of origin with objections. Both chambers voted. Only one reached the two-thirds requirement.

| Competing reading | Initially | After the change |
|---|---|---|
| The veto stood. | selected | rejected |
| The two chambers overrode it. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Steps | return with objections, both votes | return with objections, both votes | pass (unchanged) |
| Interruption | one chamber short | both override | pass → fail |

**Why these senses matter**

- Steps · [return objections](../../tables/entries/presidential-veto.md) — A return and the results of both votes are recorded.
- Interruption · [override effect](../../tables/entries/presidential-veto.md) — One successful vote cannot overcome the veto on its own.
- Context · [vote denominator](../../tables/entries/meeting-quorum.md) — The threshold must be checked against the proper voting base in each chamber.

**Initial reading** · The bill did not pass over the veto.

**Change one input** · A corrected roll call shows that the second chamber also reached the required two-thirds vote.

**Potential interruptions present** · one chamber short → both override. All other check inputs stay fixed.

**Revised reading** · The veto occurred but was overcome. The bill becomes law over the president’s objection.

Trace `two-chambers-initial` (complete) → `two-chambers-revised` (incomplete).

## Campaign invitation

**Does this fictional campaign file show that an offer was taken up for discussion?**

An intermediary proposes supplying a campaign with research about a rival. A reply accepts a meeting on that subject. The archive attributes the reply to the campaign office and contains no record of delivery.

| Competing reading | Initially | After the change |
|---|---|---|
| The office agreed to discuss the offer. | selected | rejected |
| Only the invitation can be attributed to the exchange. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Steps | proposed assistance, accepting reply | proposed assistance, accepting reply | pass (unchanged) |
| Interruption | no transfer record | reply by unrelated party | pass → fail |

**Why these senses matter**

- Steps · [campaign object](../../tables/entries/campaign-contact.md) — The proposal offers research on a rival and the file contains a reply accepting a meeting on that subject.
- Interruption · [contact response](../../tables/entries/campaign-contact.md) — A response can be attributed to the office only if the sender acted for it. Evidence of delivery is unnecessary for this narrower claim.
- Context · [shared assertion](../../tables/entries/historical-corroboration.md) — Identify the precise assertion the two items bear on before weighing their support.

**Initial reading** · Report agreement to meet. Leave receipt open.

**Change one input** · The reply is traced to a commentary account outside the campaign that had copied the invitation.

**Potential interruptions present** · no transfer record → no transfer record, reply by unrelated party. All other check inputs stay fixed.

**Revised reading** · The file now supports the offer alone. It supplies no acceptance by the office.

Trace `campaign-invitation-initial` (complete) → `campaign-invitation-revised` (incomplete).

## Inland checks

**Can this agreed route operate without a scheduled frontier inspection?**

For this category of goods the partners recognize the same product tests and accept customs verification at an inland terminal. The schedule specifies no further stop for the category.

| Competing reading | Initially | After the change |
|---|---|---|
| The agreement permits the described route without a routine frontier inspection. | selected | rejected |
| The schedule still requires inspection at the frontier. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Steps | recognized product tests, inland verification | recognized product tests, inland verification | pass (unchanged) |
| Interruption | inland check | frontier inspection required | pass → fail |

**Why these senses matter**

- Steps · [regulatory alignment](../../tables/entries/goods-border-controls.md) — Both regulatory and customs verification are accounted for.
- Interruption · [inspection location](../../tables/entries/goods-border-controls.md) — The agreement assigns the routine check inland.
- Context · [policy implementation](../../tables/entries/public-policy-program-service-regulation-implementation.md) — Implementation requires a place and process for actual verification.

**Initial reading** · The arrangement relocates a check while keeping verification in place.

**Change one input** · An annex adds a mandatory frontier inspection for this category, leaving the inland check in place.

**Potential interruptions present** · inland check → inland check, frontier inspection required. All other check inputs stay fixed.

**Revised reading** · That category now requires the additional stop.

Trace `inland-checks-initial` (complete) → `inland-checks-revised` (incomplete).

## Delegated board

**Did the regional board have authority to take this vote?**

The charter delegates the decision to the board, provides a quorum rule and records the vote. The attendance register satisfies the rule.

| Competing reading | Initially | After the change |
|---|---|---|
| The board had the delegated power and sufficient attendance. | selected | rejected |
| The vote lacked the required attendance. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Steps | delegation, vote recorded | delegation, vote recorded | pass (unchanged) |
| Interruption | chair absent | below quorum | pass → fail |

**Why these senses matter**

- Steps · [formal competence](../../tables/entries/institutional-comparison.md) — The relevant delegation and exercise are documented.
- Interruption · [quorum threshold](../../tables/entries/meeting-quorum.md) — The chair’s absence does not defeat the rule because the remaining attendance suffices.
- Context · [reconsideration vote](../../tables/entries/presidential-veto.md) — A recorded vote can fail to have the claimed effect if a required condition was missing.

**Initial reading** · The two procedural conditions are met. The merits remain a separate issue.

**Change one input** · A corrected attendance count removes the observers who had been counted as members and falls below quorum.

**Potential interruptions present** · chair absent → chair absent, below quorum. All other check inputs stay fixed.

**Revised reading** · The delegation remains, but this meeting lacked the required attendance.

Trace `delegated-board-initial` (complete) → `delegated-board-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
