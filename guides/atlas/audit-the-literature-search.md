# What could this search have missed?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `audit-the-literature-search`

**For whom** · A researcher documenting how a set of papers was found or compared.

Write down the population of records and the path by which they can enter the result. Check the direction or basis of the search and inventory its coverage conditions.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Search or comparison basis used | matches | Basis required | — |
| Coverage | Sources or restrictions accounted for | covers every item in | Coverage conditions in the plan | — |

**Where to stop** · A reproducible search need not be exhaustive. Access, database coverage, indexing delays and unpublished work can still limit the claim.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the bibliography survey include both branches of the archive?](#archive-scope)

## Find replications

**Could this search find later papers citing either version?**

The team seeks later work citing a published article or its preprint. It follows cited-by links from the published record only. The index keeps the versions separate.

| Competing reading | Initially | After the change |
|---|---|---|
| The search implements the two-version plan. | rejected | selected |
| One route for finding responses remains unsearched. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | incoming links | incoming links | pass (unchanged) |
| Coverage | published | published, preprint | fail → pass |

**Why these senses matter**

- Basis · [forward chain](../../tables/entries/citation-chasing.md) — Later papers supply references to either seed.
- Coverage · [chain coverage](../../tables/entries/citation-chasing.md) — Separate citation records require starting at both versions.
- Context · [transmission chain](../../tables/entries/testimony-dependence.md) — Some claims travel through an intermediate version without mentioning the final one.

**Initial reading** · Preprint-only responses could escape this search.

**Change one input** · The researchers query the preprint record too and combine the results.

**Sources or restrictions accounted for** · published → published, preprint. All other check inputs stay fixed.

**Revised reading** · Both planned routes are covered. Read the hits before calling them replications.

Trace `find-replications-initial` (incomplete) → `find-replications-revised` (complete).

## First two years

**Can the editor compare these as two-year citation counts?**

The source indexes reviews in one field and one publication year. One report gives lifetime citations and the other uses the first two years.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair follows the two-year comparison plan. | rejected | selected |
| The observation windows differ. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | mixed windows | two years each | fail → pass |
| Coverage | reviews, same field, same year | reviews, same field, same year | pass (unchanged) |

**Why these senses matter**

- Basis · [accrual window](../../tables/entries/citation-window.md) — Each article needs the same accrual period for this comparison.
- Coverage · [comparison cohort](../../tables/entries/citation-window.md) — The peer set was chosen to hold field, cohort and document type fixed.
- Context · [rate](../../tables/entries/comparative-quantity.md) — The interval over which events accrue affects how counts can be compared.

**Initial reading** · The peer set fits, but the older window definition counts later attention.

**Change one input** · Both exports are restricted to each paper’s first two years.

**Search or comparison basis used** · mixed windows → two years each. All other check inputs stay fixed.

**Revised reading** · The counts are now comparable under the plan. They still record attention.

Trace `first-two-years-initial` (incomplete) → `first-two-years-revised` (complete).

## Shoreline scan

**Does the imported query still require both study topics?**

A two-topic plan lists coast and shoreline as alternatives plus monitoring. The second service reads the punctuation as a single list of alternatives.

| Competing reading | Initially | After the change |
|---|---|---|
| Both concepts are still mandatory. | rejected | selected |
| The translation accepts a study about either topic alone. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | one list | two required blocks | fail → pass |
| Coverage | coast, shoreline, monitoring | coast, shoreline, monitoring | pass (unchanged) |

**Why these senses matter**

- Basis · [block logic](../../tables/entries/database-search-translation.md) — The review requires a monitoring block as well as a coastal term.
- Coverage · [concept block](../../tables/entries/database-search-translation.md) — All three planned expressions are present in the translated query.
- Context · [information need](../../tables/entries/search-relevance.md) — The review’s information need determines which combinations qualify.

**Initial reading** · The vocabulary survived but the logic changed.

**Change one input** · The analyst groups the two coastal alternatives and joins that block to monitoring with AND.

**Search or comparison basis used** · one list → two required blocks. All other check inputs stay fixed.

**Revised reading** · The translated expression matches the planned logic. Database coverage may still differ.

Trace `shoreline-scan-initial` (incomplete) → `shoreline-scan-revised` (complete).

## Archive scope

**Did the bibliography survey include both branches of the archive?**

The plan asks for catalogued correspondence from the north and south branches. The export is limited to catalogued correspondence. The branch selection page is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| Both branches entered the search frame. | unresolved | rejected |
| The export was restricted to one branch. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | catalogued correspondence | catalogued correspondence | pass (unchanged) |
| Coverage | **unknown** | north, south | unresolved → fail |

**Why these senses matter**

- Basis · [sampling frame](../../tables/entries/sampling-generalization.md) — The frame excludes uncatalogued material by design.
- Coverage · [subset specification](../../tables/entries/data-version-citation.md) — The requested subset spans two branches.
- Context · [chain coverage](../../tables/entries/citation-chasing.md) — A search cannot expose links from a collection it never reaches.

**Initial reading** · The type of material fits. The branch scope remains unknown.

**Change one input** · An archived parameter file shows a filter for north alone.

**Sources or restrictions accounted for** · **unknown** → north. All other check inputs stay fixed.

**Revised reading** · South is missing. Rerun the export before claiming both branches.

Trace `archive-scope-initial` (incomplete) → `archive-scope-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
