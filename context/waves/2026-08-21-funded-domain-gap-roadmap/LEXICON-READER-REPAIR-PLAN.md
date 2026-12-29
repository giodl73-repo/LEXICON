# Lexicon Reader · repairing lookup before Collection Wave 5

**2026-12-29 · commissioned after the [100-question study](LEXICON-100-QUESTIONS-RESULT.md)**

Public repository LEXICON, active product Lexicon, local checkout sometimes
`repos/knowledge-systems/factorium`. Historical Formarium and Factorium imports
remain frozen. This is an internal revision of Collection Wave 4. Wave 5
remains on hold. No new case, recipe or canonical entry may be booked against it.

## Reader outcome

A reader brings a real question to the front door. The result should name
the relevant distinction, lead to a passage that resolves it, and show what
would change the answer. For ambiguous terms, show the sense and other
possible readings. For a weak match or a gap, identify what the search
actually matched and how to narrow it. A word match must never be presented
as proof. The reference still works offline.

The 100 titles used to find gaps are now **development examples**. Aim to
repair all 80 misses, complete the nine partials and retain all 11 direct
answers on the original titles. Preserve the blocked historical Windows
route and its repaired 11 / 9 / 80 baseline. Check all 100 short searches
as well. Never tune the production ranker to a test title, ID, answer key,
URL or result order. Do not serve benchmark files to the book or grant
credit for snippets, word overlap, extra clicks, the wrong sense or papers
behind an external link. Do not silently weaken a frozen answer requirement.

## What belongs in the books

- Keep the existing 800 Tables, 185 recipes, 750 cases and their evidence
  intact. Add bounded explanatory material to **Lexicon Reader**. Use
  exact links to the underlying sense and worked examples where applicable.
  The issue is how to apply the reference, including what additional
  subject knowledge is required. Keep the role of that knowledge visible.
- A reading should carry a reusable explanation, an example and a reason to
  change or limit the inference. Group related reader jobs. Include the
  nearest confusing alternative. Credit outside sources for domain facts.
  Identify contested interpretation, the jurisdiction or tradition in play,
  and what the evidence cannot establish. Keep the new material at
  candidate maturity. No word-for-word forum answers or question bank.
- Integrate these readings into the ordinary home search and Reader routes.
  Keep canonical identity, specialist views, filters, case links and article
  navigation intact. Maintain separate counts for the reference, Atlas
  and teaching material. No new authority for reference facts.
- Use general lexical evidence for search. Preserve exact names and short
  phrases, recognize inflection and punctuation, weigh a cluster of
  discriminating terms more than the words used to ask a question. Keep
  relevance separate from publication ownership. Expose the method and
  links for inspection.

## Evaluation locked before implementation

1. Retain the frozen question files, editorial criteria and original
   results. Compare (a) repaired sim-79, (b) the replacement ranking over
   its original records only, (c) the old ranking over the expanded
   publication and (d) both changes together. Include a standard BM25
   control on the same fields and budget. Label paired changes on familiar
   tasks as regression evidence. Report first-result, five-result and
   retry counts separately. Only (d) is the proposed new home search.
2. **Fresh external sample.** The question pool is identified in
   [the prospective selection register](../../../fixtures/lexicon-reach/pools.json).
   Titles have not been inspected during this collection. Use 20 communities
   and five questions per community in the original order. For full pools
   use the next page of popular, difference and what-is results ordered
   by votes from the [questions](https://api.stackexchange.com/docs/questions)
   and [search](https://api.stackexchange.com/docs/search) endpoints.
   For writing, literature and history the first difference page was short.
   Use the first vs page for their comparison queue. Exclude all posts
   in the first study's API pools and all 100 original authors. Never
   use this second pool in product development before the edition freeze.
3. Lock the revision and its search data before opening the fresh queue.
   Take the first two eligible distinctions from each comparison queue,
   one meaning from what-is and the first eligible open title and first
   other eligible application from popular. Preserve the presentation
   order distinction, distinction, meaning, application, open.
   Follow API order within each queue. If a category runs out, use the
   remaining eligible titles in popular, what-is and comparison order.
   A distinction must compare named things. A meaning requests an
   explanation of a term. An application asks a practical question or
   seeks an explanation of an observation or choice. Open has no topic
   preference. Apply the [original exclusions](LEXICON-100-QUESTIONS-PLAN.md)
   for self-containment, length, authorship, language and safety. Exclude
   rephrasings of the same underlying task, record editorial skips, and
   use distinct accounts across all 200. A shortage of reference coverage
   is never a reason to skip. The new sample is a later slice of the
   vote order. Comparisons of interest use the same 100 tasks in each
   condition, never raw differences between the two samples.
4. Record each fresh title, source, author, license, answer requirement
   and 1–5 word retry using only title terms before retrieving results.
   Keep the original five-group budget after the top 20 matching records.
   Score the best single linked page, with reasons for misses and a
   literal anchor for every positive judgment. Inspect the pool without
   retrieval method and rank displayed. Content or topic may identify a
   new page. One AI reviewer is involved, with no independent rating.
   Keep edition-specific evidence separate if shared pages change.
5. The primary new-sample comparison is the count of **direct** answers
   on the full title in the proposed edition versus repaired sim-79.
   Report losses, gains, ties and partial answers even if that comparison
   is flat or negative. After opening the queue no further product
   changes may be counted as unseen gains on it. If treated as development
   data in a later pass, publish all prior outcomes and use a new split.
6. Recheck the actual local files with Chromium, including both query
   variants, full result order, result links and filters. Check navigation
   to Tables and worked cases, every new source link's format, text
   anchors, no-match behavior, accessibility at narrow widths, full
   catalog lookup, original controls, reproducible manifests and
   offline packaging. Keep originals and the first scorecard intact.

## Internal commissioning review under .roles

| Group | Finding and closure condition |
|---|---|
| Parliament | Major. Reusing exposed questions cannot establish generalization. Lock a new pool, keep the full denominator and report reranking and coverage separately with controls. |
| Editorial | Major. Resist single-topic answers that only restate a query. Link applied reasoning to the exact underlying sense and show a counterexample or explicit limit. Every claimed direct answer must reside on a single destination. |
| Assurance | Major. Use specific domain references, preserve attribution and surface uncertainty. Check calculations and conventions. Preserve earlier approvals and all known failed gates. |
| Stakeholders | Major. Implement the fixes in the real reading route. The user must be able to inspect results from outside the evaluation and reproduce every outcome locally. |

This is an AI review applying the role files. Independent reader observations,
review custody and the existing publication gates remain separate.
