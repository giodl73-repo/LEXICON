# When is a missing trace evidence?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `reason-from-silence`

**For whom** · A researcher deciding how much weight to give an archival absence.

Describe the trace an event would normally leave. Establish that the recording practice covers it and trace the relevant records through survival and retrieval. Name any failure that could hide the trace even if the event occurred.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Expectation | Demonstrated recording practices | covers every item in | Practices the inference needs | — |
| Gaps | Known gaps in this search | shares nothing with | Gaps that could hide this trace | — |

**Where to stop** · A carefully established absence can weigh against a narrow claim. It cannot supply the details of a missing episode or turn a plausible reconstruction into an observed fact.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Unlisted apprentice

**Does the missing name rule out apprenticeship in the shop?**

An intact payroll series names every paid worker. A family story calls Mira an unpaid apprentice. Her name does not occur under either known spelling.

| Competing reading | Initially | After the change |
|---|---|---|
| The absence weighs against a registered apprenticeship. | unresolved | selected |
| Unpaid apprentices fell outside the clerk’s recording duties. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Expectation | paid workers | unpaid apprentices | fail → pass |
| Gaps | none found | missing pages, untested spelling | pass (unchanged) |

**Why these senses matter**

- Expectation · [record creation practice](../../tables/entries/archival-silence.md) — Ask whom the clerk was expected to list.
- Gaps · [archival discoverability](../../tables/entries/archival-silence.md) — The relevant volumes and both spellings were searched.
- Context · [collection completeness](../../tables/entries/collection-identity-membership-arrangement-completeness.md) — An intact payroll can be complete for its own purpose while missing unpaid workers.

**Initial reading** · The original search tests paid employment. It leaves unpaid training untouched.

**Change one input** · Instructions and comparison pages show that the roll also recorded every unpaid apprentice by name.

**Demonstrated recording practices** · paid workers → paid workers, unpaid apprentices. All other check inputs stay fixed.

**Revised reading** · The expanded practice makes the absence evidence against a registered apprenticeship. Informal lessons could still escape the roll.

Trace `unlisted-apprentice-initial` (incomplete) → `unlisted-apprentice-revised` (complete).

## Blank ownership year

**Does an empty transfer search prove that the collector held the vase all decade?**

The registry recorded all formal transfers of this vase under its inventory mark. No transfer appears in the searchable files. Two consecutive annual volumes are missing.

| Competing reading | Initially | After the change |
|---|---|---|
| Continuous possession is established. | rejected | rejected |
| A transfer could fall in the missing volumes, or custody could change without a formal transfer. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Expectation | object mark, formal transfer | object mark, formal transfer | pass (unchanged) |
| Gaps | lost volume | lost volume, unsearched alias | fail → pass |

**Why these senses matter**

- Expectation · [object match](../../tables/entries/object-provenance.md) — The inventory mark distinguishes this vase from its pair.
- Gaps · [provenance gap](../../tables/entries/object-provenance.md) — A gap interrupts the chain even when object identity is secure.
- Context · [possession](../../tables/entries/possession-ownership-property-interest-agreement-contract-exchange-transaction.md) — Physical possession can move without a recorded change in title.

**Initial reading** · The gap blocks the decade-long inference. Search for duplicates and distinguish formal title records from physical custody.

**Change one input** · An intact duplicate covers both lost volumes and the same mark search finds no transfer.

**Known gaps in this search** · lost volume → none found. All other check inputs stay fixed.

**Revised reading** · The search now weighs against a registered transfer. It still cannot place the vase physically with the collector every year.

Trace `blank-ownership-year-initial` (incomplete) → `blank-ownership-year-revised` (complete).

## Missing stair

**Does the excavation exclude a stair on the west wall?**

The surviving stone wall has no visible sockets. Every stair of the proposed design leaves two deep sockets. A later repair may have replaced that stretch of masonry.

| Competing reading | Initially | After the change |
|---|---|---|
| The preserved wall weighs against the proposed socketed stair. | unresolved | selected |
| Replacement stone may have erased the evidence. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Expectation | deep sockets | deep sockets | pass (unchanged) |
| Gaps | **unknown** | replaced wall, surface loss | unresolved → pass |

**Why these senses matter**

- Expectation · [documented feature](../../tables/entries/historical-reconstruction.md) — The proposed construction predicts a specific trace.
- Gaps · [record survival](../../tables/entries/archival-silence.md) — An original surface and a repaired stone face could retain different evidence.
- Context · [reconstruction alternative](../../tables/entries/historical-reconstruction.md) — The alternative design changes the expected trace and must be tested independently.

**Initial reading** · Withhold a negative inference until the wall’s survival is established.

**Change one input** · A conservation survey establishes intact original masonry and surface across the proposed attachment zone.

**Known gaps in this search** · **unknown** → none found. All other check inputs stay fixed.

**Revised reading** · The intact surface now weighs against a socketed stair there. A freestanding stair would leave different traces.

Trace `missing-stair-initial` (incomplete) → `missing-stair-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
