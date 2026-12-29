# Can a reader recover the object the author meant?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `identify-the-release`

**For whom** · A catalog editor auditing a data citation after a repository move.

Name the intended object and version. Resolve the identifier or mapping and compare the destination with the claim. Check that the surviving record retains the specific detail needed to identify or interpret the object.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Target | Target found | matches | Target named in the claim | — |
| Detail | Details preserved | includes | Detail needed for recovery | — |

**Where to stop** · Identification, current access and authority to reuse material are separate decisions. These tests do not certify the contents of the object.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Harbor map

**Does the old reference still identify the harbor map?**

The register links the identifier to map H17. The resolver returns an item page for H17 with its accession number. The audit requires the correct map and a matching accession entry.

| Competing reading | Initially | After the change |
|---|---|---|
| The identifier still locates the intended record. | selected | rejected |
| The reference may lead only to a collection. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | map H17 | map H17 | pass → fail |
| Detail | accession H17 | accession H17 | pass (unchanged) |

**Why these senses matter**

- Target · [resolution target](../../tables/entries/persistent-identifier.md) — The destination is compared with the originally assigned object.
- Detail · [landing page description](../../tables/entries/persistent-identifier.md) — The page distinguishes the map from the collection.
- Context · [identifier](../../tables/entries/identity-naming-classification-versioning.md) — The retained name supplies the reference across the move.

**Initial reading** · The record passes the identification check. Download availability was not tested.

**Change one input** · The redirect is changed to a collection page listing H17 among many accessions.

**Target found** · map H17 → harbor collection. All other check inputs stay fixed.

**Revised reading** · The number is still visible, but the destination no longer identifies H17 as the page's subject under this rule.

Trace `harbor-map-initial` (complete) → `harbor-map-revised` (incomplete).

## Two dates

**Can the catalog recover which date describes publication?**

An export carries the right map and both dates in one unqualified field. The import task requires the publication role to be recoverable without consulting the source.

| Competing reading | Initially | After the change |
|---|---|---|
| The role survives the mapping. | rejected | selected |
| The date values survive without their roles. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | map record | map record | pass (unchanged) |
| Detail | two dates | publication role | fail → pass |

**Why these senses matter**

- Target · [destination property](../../tables/entries/metadata-crosswalk.md) — The destination still describes the same map.
- Detail · [round trip loss](../../tables/entries/metadata-crosswalk.md) — The date values do not indicate their source functions.
- Context · [metadata property](../../tables/entries/metadata-scope.md) — The original properties had different meanings even where their value type matched.

**Initial reading** · Keep the dates and flag the unresolved role.

**Change one input** · A revised export attaches a controlled publication qualifier to the corresponding date.

**Details preserved** · two dates → two dates, publication role. All other check inputs stay fixed.

**Revised reading** · The importer can recover that date's role. Other source distinctions need their own checks.

Trace `two-dates-initial` (incomplete) → `two-dates-revised` (complete).

## East district

**Can a reader recover the eastern-district subset of release four?**

The citation links to a preserved release four, but the copied table includes only the collection title. The stored filter field is unreadable.

| Competing reading | Initially | After the change |
|---|---|---|
| The data citation is precise enough for the subset. | unresolved | selected |
| The preserved release may contain several possible districts. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | release four | release four | pass (unchanged) |
| Detail | **unknown** | east district filter | unresolved → pass |

**Why these senses matter**

- Target · [release designation](../../tables/entries/data-version-citation.md) — The earlier release is the state used for the reported result.
- Detail · [subset specification](../../tables/entries/data-version-citation.md) — The selected district distinguishes the relevant rows.
- Context · [as retrieved snapshot](../../tables/entries/provisional-data.md) — A preserved state can differ from a later revision.

**Initial reading** · Release identity is secure. Subset recovery is unresolved.

**Change one input** · A readable citation appendix gives the exact district field and value for release four.

**Details preserved** · **unknown** → east district filter. All other check inputs stay fixed.

**Revised reading** · The cited subset is now identifiable. Reproducing the calculation requires its method as well.

Trace `east-district-initial` (incomplete) → `east-district-revised` (complete).

## Entry export

**Does the exported value describe the publication state of the entry?**

The export schema defines a field for publication state. The reader receives a text value marked candidate. The dictionary says candidate belongs to editorial maturity, while publication requires a separate release value.

| Competing reading | Initially | After the change |
|---|---|---|
| The value identifies publication state. | rejected | rejected |
| The export conflates maturity with release. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | editorial maturity | publication state | fail → pass |
| Detail | candidate value | release value | fail (unchanged) |

**Why these senses matter**

- Target · [publication state](../../tables/entries/lexicon-entry-publication.md) — The governing question is whether the entry has been issued.
- Detail · [value](../../tables/entries/software-type-value-function.md) — A well-formed text value can belong to a different vocabulary.
- Context · [source property](../../tables/entries/metadata-crosswalk.md) — The source property controls which meaning can be carried forward.

**Initial reading** · The value cannot establish publication. Both the property and the vocabulary need correction.

**Change one input** · The next export reads the publication column but still carries the old candidate value.

**Target found** · editorial maturity → publication state. All other check inputs stay fixed.

**Revised reading** · The property is now correct. The release vocabulary mismatch remains unresolved.

Trace `entry-export-initial` (incomplete) → `entry-export-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
