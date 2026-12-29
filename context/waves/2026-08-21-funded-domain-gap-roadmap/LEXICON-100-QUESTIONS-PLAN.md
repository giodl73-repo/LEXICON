# Can Lexicon answer a reader's own question?

**Plan and roles review · 2026-12-29 · before running searches**

The public repository is LEXICON. The product is Lexicon. The local
checkout can be `repos/knowledge-systems/factorium`. The historical
Formarium and Factorium imports are frozen. This is a separate internal
simulation on four existing editions. It does not consume a reader
round, modify a book, test a person's comprehension or authorize release.

## Decision

Use 100 questions from 100 distinct public Stack Exchange accounts. Put
one question to each simulated reader. Ask what help the reader could
find from a standing start. Repeat **the same 100 tasks** on Waves 1
through 4. The primary comparison is the number of questions receiving
a direct answer in Wave 4 versus Wave 3 from the first search. Count
gains, losses and ties. An equal or lower direct count defeats the
hypothesis of improvement by this measure. Show partial evidence, first
position and retry results separately. Preserve all failures.

This follows the question-first practice in
[ICELINES](https://github.com/giodl73-repo/ICELINES/commit/9a121fb3bfea4337a2c7f0d5b7b4d99071a88feb)
and the [earlier two-search protocol](../../../fixtures/synthetic-users/campaign-06.json).
Here the first query remains in the questioner's own words. Reading
a returned page is part of the test. A matching heading cannot pass alone.

## Sampling and lock

The sample covers ten broad subject areas, two communities apiece and
five questions per community. These are sampling strata, not official
Dewey placements or estimates of real search traffic.

| Area | Communities |
|---|---|
| Computing and research | Computer Science, Academia |
| Mind and argument | Philosophy, Psychology |
| Religion | Christianity, Buddhism |
| Society | Economics, Politics |
| Language | English Language & Usage, Linguistics |
| Mathematics and science | Cross Validated, Physics |
| Technology and practice | Engineering, Seasoned Advice |
| Arts | Music, Photography |
| Literature | Writing, Literature |
| History and place | History, Geographic Information Systems |

Use the Stack Exchange API's [questions](https://api.stackexchange.com/docs/questions)
and [title search](https://api.stackexchange.com/docs/search) sorted by
votes. Capture up to 100 popular titles and up to 100 titles apiece
matching *difference* and *what is* in each community. Select two
distinctions, one meaning, one application or interpretation and one
open question per community. For the open slot take the highest listed
eligible popular question, logging skips. For the other four, use
editorial selection for clear, varied conceptual tasks. Favor questions
a general reader might bring to a reference. This is a purposive sample
biased toward popular questions and comparisons. The selector has seen
Lexicon. There is no claim of a blind or random draw.

Use English, self-contained, public, answered, open posts with a title
of at most 24 words, attributable author and license. Exclude sensitive
personal material, high-stakes advice, unsafe requests, duplicates,
questions needing code, equations, pictures or the post body and material
that depends on current events. Select a different account for every
slot using the network ID. Use only the decoded title. An account may
have been edited by someone else. No one is contacted or profiled.
The source register includes post and account links, public display name,
[license](https://stackoverflow.com/help/licensing), sampling pool,
rank and a pseudonymous account key. Titles retain their source licenses
separately from Lexicon. No post bodies or forum answers enter the search.

Before any scored retrieval, freeze the questions, short queries, one
specific requirement for each answer and the four edition identities.
Use 1–5 words from each title for a single retry. Record no new synonyms,
hints from returned pages, answer keys from Lexicon or result-dependent
substitutions. A retry is a controlled alternative, not observed behavior.

## Routes and decision rules

1. Use the delivered home search in its default grouped view without
   filters. Enter the whole title. Read the main linked page for each
   of the first five visible groups after grouping the first 20 records.
   Treat the five pages as a reading budget. Check the browser against
   the replay. Additional links, off-site sources and implicit background
   knowledge cannot supply a missing answer.
2. Repeat with the shorter query. Report the best single page across
   those two searches. Never add two partials into a direct answer.
3. In a separate comparison run a plain BM25 index on Wave 4 over the
   same title, summary and body text, with the same five-group budget
   and full question. Use lowercase ASCII word tokens after accent
   normalization, the search stop list, one vote per query term,
   k1 = 1.2, b = 0.75 and positive log IDF. Do not tune it. This is a
   diagnostic for ranking, outside the reader's score.
4. Pool candidate pages per question, hiding rank, retrieval method and
   edition when screening candidates. Read plausible passages against
   the frozen requirement. Record positive evidence as a literal anchor
   in a delivered page with an editorial explanation. Check the actual
   edition when a page has changed. Keep a reason for every miss.
   Check for additional useful passages outside the reader budget by
   inspecting the wider reference. A manual discovery helps diagnosis
   only. Failure to find a passage never proves absence.
5. **Direct** means one page supports the central answer to the title
   as asked, with the required distinction, mechanism, condition or
   limit. **Partial** means it supplies a specific usable piece but leaves
   a named part unmet. **Miss** includes a topic match, echoed question,
   generic advice, navigation alone and unsupported extrapolation.
   No forum answer or outside fact earns Lexicon credit. These are
   editorial evidence judgments, not an independent check of factual
   truth, a chat answer or a real user's reaction.

## Commissioning review

This is an internal AI review against the [role index](../../../.roles/ROLE.md).

- **Parliament.** The methodologist and split reviewer require a frozen
  external list, the same questions in each edition and no replacements
  after retrieval. The control reviewer requires comparable page budgets.
- **Editorial.** The practitioner and lexicographer require evidence on
  the actual linked page. Numeracy requires separate one-search, retry,
  rank and diagnostic counts. The denominator stays at 100.
- **Assurance.** Preserve author credit, individual links, licensing,
  edition hashes and all zero scores. A hidden rank cannot hide a
  recognizable topic or a familiar entry. Independent review is pending.
- **Stakeholders.** Supply a portable register with every question,
  replayable rankings, answer limits and a prioritized repair list.
  Do not mix a proposed repair into the baseline.
