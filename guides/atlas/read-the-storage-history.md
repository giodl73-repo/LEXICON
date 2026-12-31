# What did storage change about the product?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-storage-history`

**For whom** · A stock manager checking a claim about the condition of an item after storage.

Separate the present reading from the history that could have produced it. Identify the comparison state and verify that the records cover the period, exposure and product required by the proposed explanation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Reference | Reference used in the comparison | matches | Reference required by this claim | — |
| History | Storage or test evidence retained | covers every item in | Conditions needed to support the interpretation | — |

**Where to stop** · An observed decline can have several contributors. The procedure identifies evidence relevant to a particular account and leaves unsupported causal shares open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the archive compare the returned master with its original condition?](#archive-copy)

## Full pack

**Can the report support eighty percent capacity retention?**

A pack delivered 50 ampere-hours when new and now delivers 40 on a full test. The report says the current test used the same temperature, rate and endpoints.

| Competing reading | Initially | After the change |
|---|---|---|
| The two results support the capacity-retention calculation. | selected | rejected |
| The comparison changes a test condition. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | new full capacity | new full capacity | pass (unchanged) |
| History | temperature, rate, endpoints | temperature, rate, endpoints | pass → fail |

**Why these senses matter**

- Reference · [capacity baseline](../../tables/entries/battery-charge-health.md) — Retention compares a current full test with the original one.
- History · [battery test basis](../../tables/entries/battery-charge-health.md) — The intended calculation needs a common test basis.
- Context · [initial charge state](../../tables/entries/storage-discharge-duration.md) — The initial charge state for a run alone cannot establish retained capacity.

**Initial reading** · Forty divided by fifty gives 80 percent under the matched protocol.

**Change one input** · The lab finds the present discharge test used a different rate.

**Storage or test evidence retained** · temperature, rate, endpoints → temperature, endpoints. All other check inputs stay fixed.

**Revised reading** · The raw quotient is unchanged, but the data no longer establish retention on the original test basis.

Trace `full-pack-initial` (complete) → `full-pack-revised` (incomplete).

## Idle pack

**Can this stored pack act as a calendar comparison for the used pack?**

Two packs from one batch are the same age. One is stored without cycling. Its average temperature differs from the cycled pack’s comparison condition. The study requires a matched thermal history.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair meets the study’s calendar-control rule. | rejected | selected |
| Temperature is another difference between them. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | same batch | same batch | pass (unchanged) |
| History | same age, idle | same age, idle, matched temperature | fail → pass |

**Why these senses matter**

- Reference · [aging control](../../tables/entries/battery-aging-history.md) — The unused unit belongs to the cohort under comparison.
- History · [elapsed storage](../../tables/entries/battery-aging-history.md) — Equal age and no cycling leave the specified temperature condition to be checked.
- Context · [analysis horizon](../../tables/entries/asset-life-cycle-plan.md) — The comparison horizon covers the same elapsed interval for both units.

**Initial reading** · The stored pack fails the matching rule.

**Change one input** · A second stored unit from the batch has the same age and the specified matched temperature history.

**Storage or test evidence retained** · same age, idle → same age, idle, matched temperature. All other check inputs stay fixed.

**Revised reading** · That unit meets the stated rule. Charge history can still limit a stronger attribution.

Trace `idle-pack-initial` (incomplete) → `idle-pack-revised` (complete).

## Tomato history

**Does this comparison support investigating chilling as a cause of uneven ripening?**

Two tomato lots at the same maturity are inspected at the same time after warming. Uneven color appears in only one lot. Its storage logger file is unreadable.

| Competing reading | Initially | After the change |
|---|---|---|
| The lots show a relevant chilling contrast. | unresolved | selected |
| A different storage explanation is needed. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | same crop and maturity | same crop and maturity | pass (unchanged) |
| History | **unknown** | longer chilling, above freezing, matched follow-up | unresolved → pass |

**Why these senses matter**

- Reference · [commodity stage](../../tables/entries/produce-chilling-injury.md) — Ripening stage affects how a lot responds to cold.
- History · [chilling exposure](../../tables/entries/produce-chilling-injury.md) — The proposed contrast needs a recorded period of greater chilling without freezing.
- Context · [quality loss](../../tables/entries/postharvest-loss.md) — The observed issue concerns market quality. The mass may be unchanged.

**Initial reading** · Matching the fruit is useful, but the exposure remains unknown.

**Change one input** · A backup record shows only the uneven lot had prolonged above-freezing exposure in the crop’s chilling range.

**Storage or test evidence retained** · **unknown** → longer chilling, above freezing, matched follow-up. All other check inputs stay fixed.

**Revised reading** · Chilling merits investigation under this comparison. Other handling differences remain possible.

Trace `tomato-history-initial` (incomplete) → `tomato-history-revised` (complete).

## Archive copy

**Can the archive compare the returned master with its original condition?**

The catalog identifies the returned object as the preservation master. The archive has a current inspection and the intake record. A transfer between depots is undocumented.

| Competing reading | Initially | After the change |
|---|---|---|
| The file meets the archive’s comparison rule. | rejected | selected |
| A custody gap prevents applying that rule. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | preservation master | preservation master | pass (unchanged) |
| History | intake, current check | intake, current check, continuous custody | fail → pass |

**Why these senses matter**

- Reference · [preservation master](../../tables/entries/preservation-surrogate.md) — An access copy would be the wrong reference object.
- History · [chain of custody](../../tables/entries/archival-provenance.md) — The archive requires evidence linking the original and current object throughout storage.
- Context · [capacity baseline](../../tables/entries/battery-charge-health.md) — Like a capacity comparison, the question depends on which baseline is legitimate.

**Initial reading** · The inspections exist but the transfer history remains incomplete.

**Change one input** · The depot log supplies the missing signed handover and reconciles both identifiers.

**Storage or test evidence retained** · intake, current check → intake, current check, continuous custody. All other check inputs stay fixed.

**Revised reading** · The record now meets the stated rule for comparing the two inspections.

Trace `archive-copy-initial` (incomplete) → `archive-copy-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
