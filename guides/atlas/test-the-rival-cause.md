# What would separate these explanations?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-the-rival-cause`

**For whom** · A reader testing a causal story against an explicit alternative.

Sketch the steps expected if the proposed cause operated. Find a contrast in which those steps could be observed. Specify which other changes would let the rival explanation produce the same result. Check the mechanism and the background separately.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Path | Mechanism traces found | covers every item in | Links predicted by the claim | — |
| Background | Other changes across the contrast | shares nothing with | Changes that enable the rival | — |

**Where to stop** · The test evaluates the stated contrast. Unrecorded alternatives, overdetermination and retrospective explanations remain possible even where both checks pass.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Canal and mill

**Did the new canal bring the mill back into operation?**

The mill reopened after a canal extension. Freight books show canal deliveries entering its stores before reopening. An adjoining mill without canal access stayed closed. Only the reopened mill is reported to have received a capital grant.

| Competing reading | Initially | After the change |
|---|---|---|
| Lower transport costs made operation possible. | retained-option | retained-option |
| Only the reopening mill received a grant that enabled the restart. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Path | canal delivery, mill receipt | canal delivery, mill receipt | pass (unchanged) |
| Background | capital grant | capital grant, new power supply | fail → pass |

**Why these senses matter**

- Path · [process evidence](../../tables/entries/historical-causation.md) — The freight route reaches the relevant mill.
- Background · [background constraint](../../tables/entries/counterfactual-dependence.md) — The comparison must address unequal financing.
- Context · [causal mechanism](../../tables/entries/causal-reasoning.md) — Evidence of a route to the mill stops short of demonstrating cost savings large enough to enable production.

**Initial reading** · The delivery chain is visible. The initial comparison cannot distinguish a transport effect from unequal capital support.

**Change one input** · Grant accounts show that both mills received equal financing and neither changed power supply.

**Other changes across the contrast** · capital grant → none found. All other check inputs stay fixed.

**Revised reading** · Both mills received grants, so unequal funding cannot explain the difference. Actual freight charges and production accounts would still be needed to argue that lower costs made the difference.

Trace `canal-and-mill-initial` (incomplete) → `canal-and-mill-revised` (complete).

## Memoir vote

**Did the delegate oppose the plan for the reason given decades later?**

In a memoir a delegate says that loss of local control drove a vote against merger. A contemporary roll records the vote. Two successive drafts differed only in the local-control clause. No contemporary explanation has been located.

| Competing reading | Initially | After the change |
|---|---|---|
| The delegate objected to this clause before voting. | retained-option | selected |
| The objection may have been a tactical position. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Path | negative vote | negative vote, prior objection to clause | fail → pass |
| Background | none found | new constituency order, other draft change | pass (unchanged) |

**Why these senses matter**

- Path · [motivating consideration](../../tables/entries/rationalization-self-explanation.md) — A later avowal and an earlier motive need separate support.
- Background · [contemporary horizon](../../tables/entries/historical-agency.md) — Use changes that were available to the actor at the time.
- Context · [rationale](../../tables/entries/motive-desire-intention-rationale.md) — A rationale given in hindsight can be sincere even when it fails to establish the motive at the ballot.

**Initial reading** · Keep the memoir as the later account. Check earlier correspondence before treating it as the operative motive.

**Change one input** · A letter written before the ballot threatens opposition if this clause survives.

**Mechanism traces found** · negative vote → negative vote, prior objection to clause. All other check inputs stay fixed.

**Revised reading** · The letter supports a contemporaneous objection. It cannot exclude additional tactical reasons or prove that the vote would have changed.

Trace `memoir-vote-initial` (incomplete) → `memoir-vote-revised` (complete).

## Backup bridge

**Would closing the east bridge have stopped grain from reaching the market?**

Cart tickets link the east crossing to market deliveries. In a second week it closed and arrivals stopped. The market stayed open. The status of the west crossing during the closure is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The east bridge was indispensable. | unresolved | unresolved |
| A usable western route might have substituted if it too had not been blocked. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Path | east crossing, market delivery | east crossing, market delivery | pass (unchanged) |
| Background | **unknown** | west closure, market shutdown | unresolved → fail |

**Why these senses matter**

- Path · [process evidence](../../tables/entries/historical-causation.md) — The ordinary path is documented.
- Background · [background constraint](../../tables/entries/counterfactual-dependence.md) — The hypothetical removal must leave possible substitutes available.

**Initial reading** · The first week establishes use. Seek a closure with the alternative crossing available to test necessity.

**Change one input** · Repair accounts place both bridges out of use during the second week.

**Other changes across the contrast** · **unknown** → west closure. All other check inputs stay fixed.

**Revised reading** · The observed interruption follows a joint closure. The effect of losing the eastern crossing alone remains unidentified.

Trace `backup-bridge-initial` (incomplete) → `backup-bridge-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
