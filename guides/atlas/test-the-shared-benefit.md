# What can one participant's use tell us about the others?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-the-shared-benefit`

**For whom** · A neighborhood researcher distinguishing access, use and cooperation.

Specify the resource or relationship at the scale people use it. State the consequence that would support the claim and inspect what happens when another person joins, withdraws or asks for help.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Object | Object examined | matches | Object named by the claim | — |
| Effect | Effect observed in the comparison | matches | Effect required by the proposed account | — |

**Where to stop** · The result concerns the stated setting and time. A property of a resource cannot choose a governance arrangement or establish motives.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Reed bank

**Do harvesters compete for this week's cut reeds?**

The marsh is costly to patrol. A ledger shows that one basket removed leaves one fewer available to the next harvester before regrowth. Its heading names a private drying rack.

| Competing reading | Initially | After the change |
|---|---|---|
| The record documents subtractable use of the marsh crop. | rejected | selected |
| The ledger may describe a store outside the marsh. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | drying rack | marsh crop | fail → pass |
| Effect | one fewer basket | one fewer basket | pass (unchanged) |

**Why these senses matter**

- Object · [resource unit](../../tables/entries/common-pool-resource.md) — A stored basket and a standing harvest belong to different inventories.
- Effect · [subtractable use](../../tables/entries/common-pool-resource.md) — The claim concerns how much remains immediately available to others.
- Context · [consumption](../../tables/entries/operational-resource-capacity-demand.md) — A withdrawal consumes part of this week's available supply.

**Initial reading** · The arithmetic fits competition for units, but the heading identifies a different stock.

**Change one input** · The field log confirms that the counts are estimates of uncut marsh reeds expressed in baskets.

**Object examined** · drying rack → marsh crop. All other check inputs stay fixed.

**Revised reading** · The marsh example now combines difficult exclusion with competing withdrawals this week.

Trace `reed-bank-initial` (incomplete) → `reed-bank-revised` (complete).

## Hill beacon

**Is simultaneous use of the hill signal nonrival in the stated range?**

Anyone with a view can read the beacon. Adding a tenth observer leaves the other nine with the same view. The report classifies the visual signal.

| Competing reading | Initially | After the change |
|---|---|---|
| The observation supports nonrival use at this scale. | selected | not-applicable |
| The tenth viewer displaces another. | rejected | not-applicable |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | visual signal | visual signal | pass → fail |
| Effect | unchanged use | unchanged use | pass (unchanged) |

**Why these senses matter**

- Object · [benefit unit](../../tables/entries/public-good.md) — The signal is the benefit under discussion.
- Effect · [nonrival use](../../tables/entries/public-good.md) — The tenth viewer supplies the marginal test.
- Context · [provision shortfall](../../tables/entries/collective-action-provision-and-appropriation-shortfalls.md) — Collecting funds for the beacon is a different question from how many people can see it.

**Initial reading** · At this viewing point the additional observer leaves the signal available to others.

**Change one input** · A revised claim asks instead about the nine reserved viewing seats, keeping the observation of the signal.

**Object named by the claim** · visual signal → places on a nine-seat deck. All other check inputs stay fixed.

**Revised reading** · The signal test says nothing about sharing a limited seat. A capacity test is needed for the deck.

Trace `hill-beacon-initial` (complete) → `hill-beacon-revised` (incomplete).

## Tool circle

**Did a cross-group tie provide the borrowed press?**

The ceramics club records a loan from the printing club arranged through a member of both. Its sign-out sheet names the press.

| Competing reading | Initially | After the change |
|---|---|---|
| The shared member mobilized equipment across groups. | selected | rejected |
| The contact may have provided no equipment. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | interclub tie | interclub tie | pass (unchanged) |
| Effect | press delivered | press delivered | pass → fail |

**Why these senses matter**

- Object · [network bridge](../../tables/entries/social-capital.md) — The shared member connects two distinct circles.
- Effect · [enacted support](../../tables/entries/social-capital.md) — The claim concerns realized help rather than a possible introduction.
- Context · [cooperation](../../tables/entries/cooperation-solidarity-reciprocity-conflict-reconciliation.md) — The parties cooperate by arranging and completing the loan.

**Initial reading** · The loan record supports this particular use of the connection.

**Change one input** · The custodian corrects the sign-out entry. It recorded an offer that was withdrawn before collection.

**Effect observed in the comparison** · press delivered → offer withdrawn. All other check inputs stay fixed.

**Revised reading** · The connection and offer remain documented. The claim that equipment arrived fails.

Trace `tool-circle-initial` (complete) → `tool-circle-revised` (incomplete).

## Rain gauge

**Did reciprocal shifts keep the community gauge staffed on both nights?**

A volunteer arrangement exchanges Tuesday duty for Wednesday duty. The agreement names the gauge. Both volunteers promise to attend but the duty log covers only Tuesday.

| Competing reading | Initially | After the change |
|---|---|---|
| The exchange kept both nights covered. | unresolved | selected |
| A promise may have left one night unstaffed. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | gauge shift exchange | gauge shift exchange | pass (unchanged) |
| Effect | one night confirmed | both nights covered | fail → pass |

**Why these senses matter**

- Object · [reciprocity](../../tables/entries/cooperation-solidarity-reciprocity-conflict-reconciliation.md) — Each promise is given in return for the other.
- Effect · [provision shortfall](../../tables/entries/collective-action-provision-and-appropriation-shortfalls.md) — A missing shift would leave a shortfall in providing the record.
- Context · [enacted support](../../tables/entries/social-capital.md) — A completed act of assistance is stronger evidence than the available tie alone.

**Initial reading** · The promise documents reciprocity. Confirm Wednesday before reporting continuous service.

**Change one input** · A countersigned Wednesday reading establishes that the other volunteer completed the exchange.

**Effect observed in the comparison** · one night confirmed → both nights covered. All other check inputs stay fixed.

**Revised reading** · Both shifts were supplied in this instance. The partnership's long-term stability remains open.

Trace `rain-gauge-initial` (incomplete) → `rain-gauge-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
