# Why did the number of records change?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `reconcile-the-rows`

**For whom** · A data editor comparing a small test file with its import.

Work through the row boundaries, keys and matches on a diagnostic subset. Check the number emitted and follow the identity of each expected item through the transformation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Total | Count of result rows in words | matches | Expected count in words | — |
| Retained | Records or links found | covers every item in | Required records or links | — |

**Where to stop** · Equal counts can hide a lost item and a duplicate. A valid result on the subset settles only those rows.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the catalog transfer preserve both map sheets?](#catalog-transfer)

## Address lines

**Did the importer keep both address records intact?**

A file contains one multiline address for Rae and one ordinary address for Jay. The import reports three rows. A content check finds both complete addresses plus an extra continuation row.

| Competing reading | Initially | After the change |
|---|---|---|
| The import preserves the two records exactly. | rejected | selected |
| It introduces an extra record. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Total | three | two | fail → pass |
| Retained | Rae intact, Jay intact | Rae intact, Jay intact | pass (unchanged) |

**Why these senses matter**

- Total · [record break](../../tables/entries/delimited-records.md) — The protected newline stays inside Rae’s record.
- Retained · [quoted field](../../tables/entries/delimited-records.md) — A correct count alone could conceal a split address.
- Context · [row grain](../../tables/entries/observation-grain.md) — The intended grain is one stored address per customer in this file.

**Initial reading** · Both addresses survived, but a continuation was also counted separately.

**Change one input** · A corrected parser emits the continuation only inside Rae’s address.

**Count of result rows in words** · three → two. All other check inputs stay fixed.

**Revised reading** · Two intact records now account for the file.

Trace `address-lines-initial` (incomplete) → `address-lines-revised` (complete).

## Shared buyer

**Did the migration keep the two permitted orders for buyer 42?**

The destination permits multiple orders per buyer. It has two distinct order rows. Both cite buyer 42. A report of the parent table has yet to arrive.

| Competing reading | Initially | After the change |
|---|---|---|
| Both orders have valid parent links. | unresolved | rejected |
| A required buyer record is missing. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Total | two | two | pass (unchanged) |
| Retained | **unknown** | buyer 42 | unresolved → fail |

**Why these senses matter**

- Total · [key multiplicity](../../tables/entries/relational-key.md) — Two child rows for one parent are permitted here.
- Retained · [foreign key match](../../tables/entries/relational-key.md) — Both references depend on a matching parent row.
- Context · [identifier](../../tables/entries/identity-naming-classification-versioning.md) — An identifier has meaning within the target table’s namespace.

**Initial reading** · The two rows could be legitimate. Parent existence remains open.

**Change one input** · The verified parent table contains no row for buyer 42.

**Records or links found** · **unknown** → none found. All other check inputs stay fixed.

**Revised reading** · Both links fail for the same missing parent. Collapsing orders would not fix it.

Trace `shared-buyer-initial` (incomplete) → `shared-buyer-revised` (incomplete).

## Customer export

**Can a two-row order export account for both customers?**

The contract calls for one summary row per customer including those with no orders. Both exported rows name Ada. Ben has no orders.

| Competing reading | Initially | After the change |
|---|---|---|
| The export preserves the customer summaries. | rejected | selected |
| A customer disappeared while another was duplicated. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Total | two | two | pass (unchanged) |
| Retained | Ada | Ada, Ben | fail → pass |

**Why these senses matter**

- Total · [join fanout](../../tables/entries/join-multiplicity.md) — Both the contract and the report specify two rows.
- Retained · [outer preservation](../../tables/entries/join-multiplicity.md) — The unmatched customer needs an explicit zero-order row.
- Context · [link target](../../tables/entries/record-linkage-quality.md) — The linkage target is a customer even though orders supply individual matches.

**Initial reading** · Two rows mask a missing customer.

**Change one input** · The exporter aggregates orders per customer and starts from the customer list. The two rows now name Ada and Ben.

**Records or links found** · Ada → Ada, Ben. All other check inputs stay fixed.

**Revised reading** · Each expected customer appears exactly once.

Trace `customer-export-initial` (incomplete) → `customer-export-revised` (complete).

## Catalog transfer

**Did the catalog transfer preserve both map sheets?**

A two-sheet survey became one grouped row. That row carries the sheet identifiers west and east. The receiving catalog expects a row per sheet.

| Competing reading | Initially | After the change |
|---|---|---|
| The result meets the sheet-level contract. | rejected | selected |
| It preserved identifiers at the wrong grain. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Total | one | two | fail → pass |
| Retained | west, east | west, east | pass (unchanged) |

**Why these senses matter**

- Total · [aggregation grain](../../tables/entries/observation-grain.md) — The aggregation collapses two required records.
- Retained · [source property](../../tables/entries/metadata-crosswalk.md) — Both source identifiers must reach the catalog.
- Context · [record break](../../tables/entries/delimited-records.md) — A record boundary must survive when the receiving software addresses each sheet separately.

**Initial reading** · Both identifiers remain visible but a single row cannot address the sheets separately.

**Change one input** · The receiving file now contains a separate row for each of the two original identifiers.

**Count of result rows in words** · one → two. All other check inputs stay fixed.

**Revised reading** · The row count and sheet inventory reconcile.

Trace `catalog-transfer-initial` (incomplete) → `catalog-transfer-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
