# Why did a record with the right words disappear?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `explain-the-missing-hit`

**For whom** · A librarian tracing a search from printed words to a returned item.

Take one known record. Inspect its indexed representation, then replay the query constraints against that representation. Find the first missing term, incompatible transformation or positional restriction.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Terms | Evidence stored or emitted | covers every item in | Evidence needed by the query | — |
| Combine | Combination applied | matches | Requested combination | — |

**Where to stop** · A matching record can rank below the visible results. These tests concern eligibility for the candidate list, before ranking.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the gallery search implement the curator’s inclusion rule?](#museum-search)

## Roof catalog

**Should the roof-and-moss query admit record five?**

A known description mentions both terms. The index records five under roof alone. The query intersects the two posting lists.

| Competing reading | Initially | After the change |
|---|---|---|
| Five is eligible for this query. | rejected | selected |
| An absent posting blocks five. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Terms | roof | roof, moss | fail → pass |
| Combine | intersection | intersection | pass (unchanged) |

**Why these senses matter**

- Terms · [posting list](../../tables/entries/inverted-index.md) — The same indexed record must appear on both lists.
- Combine · [posting intersection](../../tables/entries/inverted-index.md) — The question explicitly requires both terms.
- Context · [indexing unit](../../tables/entries/indexing-retrieval-unit.md) — The catalog indexes descriptions separately from their captions.

**Initial reading** · The printed word cannot substitute for a posting.

**Change one input** · A refresh adds five to the moss list for descriptions.

**Evidence stored or emitted** · roof → roof, moss. All other check inputs stay fixed.

**Revised reading** · Five joins the candidate set. Its visible rank is a separate matter.

Trace `roof-catalog-initial` (incomplete) → `roof-catalog-revised` (complete).

## Ice cap query

**Does the search request match the two stored pieces of ice-cap?**

The index stores ice and cap. The query analyzer also emits those terms. The service accepts a record containing either one, although the task requires both.

| Competing reading | Initially | After the change |
|---|---|---|
| The search enforces the complete two-part request. | rejected | selected |
| It also admits one-part matches. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Terms | ice, cap | ice, cap | pass (unchanged) |
| Combine | either | both | fail → pass |

**Why these senses matter**

- Terms · [query token](../../tables/entries/search-tokenization.md) — Both required tokens are available to the query.
- Combine · [variant operator](../../tables/entries/search-tokenization.md) — The retrieval condition must preserve the conjunction.
- Context · [search expression](../../tables/entries/search-relevance.md) — The visible expression gives no guarantee about the internal operator.

**Initial reading** · A record about a bottle cap could pass.

**Change one input** · The request builder now makes each part mandatory.

**Combination applied** · either → both. All other check inputs stay fixed.

**Revised reading** · Both pieces are required. Their adjacency still needs a phrase rule.

Trace `ice-cap-query-initial` (incomplete) → `ice-cap-query-revised` (complete).

## Garden phrase

**Can a search for cold frame admit this card as an exact phrase hit?**

The card index stores both position lists. Cold appears at 4 and 23. The first frame is at 8. A truncated log hides any later positions.

| Competing reading | Initially | After the change |
|---|---|---|
| An adjacent ordered pair exists. | unresolved | selected |
| The terms occur only at a distance. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Terms | cold positions, frame positions | cold positions, frame positions | pass (unchanged) |
| Combine | **unknown** | next token | unresolved → pass |

**Why these senses matter**

- Terms · [position list](../../tables/entries/positional-search.md) — The card has a positional record for each term.
- Combine · [phrase offset](../../tables/entries/positional-search.md) — At least one frame must immediately follow a cold.
- Context · [retrieval unit](../../tables/entries/indexing-retrieval-unit.md) — The candidate unit is one card even when a term occurs twice.

**Initial reading** · The early pair fails. The later occurrence still needs checking.

**Change one input** · The full list shows frame at 24.

**Combination applied** · **unknown** → next token. All other check inputs stay fixed.

**Revised reading** · The second occurrence completes the phrase on this card.

Trace `garden-phrase-initial` (incomplete) → `garden-phrase-revised` (complete).

## Museum search

**Does the gallery search implement the curator’s inclusion rule?**

The curator requests works in ink or charcoal. Both materials are searchable. The agreed relevant set includes works in a single medium. The interface requires both boxes to match.

| Competing reading | Initially | After the change |
|---|---|---|
| The filter expresses the curator’s request. | rejected | selected |
| It silently restricts the list to mixed media. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Terms | ink, charcoal | ink, charcoal | pass (unchanged) |
| Combine | both | either | fail → pass |

**Why these senses matter**

- Terms · [information need](../../tables/entries/search-relevance.md) — The information need covers both materials.
- Combine · [judged relevance set](../../tables/entries/retrieval-effectiveness.md) — A single-medium work belongs to the judged set.
- Context · [variant operator](../../tables/entries/search-tokenization.md) — Alternative terms can widen a search only if the operator allows either.

**Initial reading** · Both terms are present, but the filter loses works made with just one.

**Change one input** · The query now accepts either box with mixed works still allowed.

**Combination applied** · both → either. All other check inputs stay fixed.

**Revised reading** · The candidate rule agrees with the inclusion examples.

Trace `museum-search-initial` (incomplete) → `museum-search-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
