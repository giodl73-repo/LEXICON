# How often did Lexicon help?

**Reader simulation 01 · 29 December 2026 · internal evidence review**

In the four archived Windows builds, **home search failed before a single
reader could use it**. All 800 queries produced a blank status and no
links. I repaired the renderer and verified a separate Wave 4 build. In
that working copy, **11 of 100 questions had a direct answer, 9 had
partial help and 80 missed** on the first search. Only six direct answers
were the first result.

Wave 4 gained **one direct answer** over Wave 3 with functioning search.
Four questions improved by at least one grade, one slipped and 95 stayed
the same. That clears the [planned comparison](LEXICON-100-QUESTIONS-PLAN.md)
by the smallest possible margin. The sample is too selective and the
change too narrow to infer a general success rate or a sustained trend.

## What happened to the reader

The [incident record](LEXICON-100-QUESTIONS-INCIDENT.md) preserves the
finding made before grading. The renderer skipped a required form control
when the markup contained Windows line endings. The script returned before
registering search events. Earlier checks of rankings and Atlas filters
missed this failure on the home page. This test covers the four local
deliveries. It says nothing about the deployed site or manual browsing.

In Chromium, all **100 reader sessions in each original edition** were
blocked on both the original title and the retry. Isolated copies with
the missing control restored produced the expected ordered groups for
all 800 inputs. A separately rebuilt Wave 4 repeated all 200 searches.
Its search script, data asset and index match the archived version byte
for byte. All 100 titles returned at least five groups. Two retries
returned a valid empty result, #28 and #70. A list appearing on screen
and an answer appearing on the list are separate outcomes.

## Conditional comparison

Each task uses the title as written. The reader opens up to five group
headings. A single page must meet the requirement set before retrieval.
The second attempt uses at most five words from the original title. The
best single page across both queries determines the retry score. The
first-result column counts direct answers at rank one alone.

| Edition | First result | Direct | Partial | Miss | Any help | With retry, direct / partial / miss |
|---|---:|---:|---:|---:|---:|---:|
| Wave 1 · sim-76 | 6 | 10 | 5 | 85 | 15 | 11 / 8 / 81 |
| Wave 2 · sim-77 | 5 | 9 | 5 | 86 | 14 | 10 / 7 / 83 |
| Wave 3 · sim-78 | 5 | 10 | 7 | 83 | 17 | 11 / 10 / 79 |
| Wave 4 · sim-79 | 6 | 11 | 9 | 80 | 20 | 12 / 13 / 75 |

### Every change from Wave 3 to Wave 4

| ID | Reader's problem | Change on the original title | What determined the score |
|---|---|---|---|
| 76 | Is the photograph out of focus, shaken or blurred by motion? | Miss → direct | The top page compares streaks on the subject with stationary detail and checks focus by distance. |
| 73 | How do meter, beat and tempo fit together? | Miss → partial | The tempo page explains a beat rate. The written time signature still needs an explanation. |
| 78 | How does the exposure triangle work? | Miss → partial | The page relates aperture and time to collected light. It leaves the role and trade-offs of ISO unexplained. |
| 86 | How does a fable differ from a fairy tale? | Miss → partial | A fable's moral is described. A reader still needs the other half of the contrast. |
| 31 | What do the two labor margins capture? | Partial → miss | Participation dropped from rank five to six. The shorter query recovered it. |

The direct gain rests on one editorial decision. For #76 I credited the
same-distance comparison, the reference to camera movement and the
worked example of a sharp runner with streaking railings. A stricter
reader might require an explicit three-way diagnostic procedure. If #76
were partial, Wave 4 would have 10 direct and 10 partial answers, tying
Wave 3 on direct answers. This sensitivity check leaves the recorded
grade and 20 questions with some help unchanged.

The retry also brought new partial help on #9 (citing software), #34
(haircuts and GDP) and #56 (kinematics and dynamics). On #57, the
complete comparison of momentum with kinetic energy moved from rank 11
to rank 1. The four partial gains and one direct gain came from the
same edition. No question was replaced.

## Is the information missing or hard to find?

All 80 first-search misses remain in the denominator. A separate review
looked for useful passages outside the five-page budget.

| Among the 80 misses | Questions | Implication |
|---|---:|---|
| Direct answer found elsewhere | 5 | Check whether ordinary wording reaches the right sense. |
| Partial help found elsewhere | 12 | Improve discovery and complete the missing distinction. |
| No useful passage identified | 63 | Review scope and the need for content before optimizing rank. |

The five complete answers outside the budget concern implication and
causality (#12), social circles and election results (#39), phonetics
and phonology (#47), momentum and kinetic energy (#57), and a character's
mistake versus the writer's (#84). Only #57 had a credited direct page
among the remaining displayed groups for that title. Simply increasing
the page budget would leave the other four out of reach.

Across all 100, the wider review identified support for **16 direct and
21 partial answers**. This is a record of what was found. It cannot
prove the other 63 questions have no possible answer. A relevant
passage outside the budget never changed the first-search score.

### Where the reference helped

| Task | Questions | Direct | Partial | Miss | Any help with retry | Direct in wider review |
|---|---:|---:|---:|---:|---:|---:|
| Distinction | 40 | 7 | 6 | 27 | 16 | 10 |
| Meaning | 20 | 2 | 2 | 16 | 4 | 2 |
| Application | 20 | 2 | 0 | 18 | 4 | 4 |
| Open | 20 | 0 | 1 | 19 | 1 | 0 |

| Sampling band | Direct | Partial | Miss | Direct in wider review |
|---|---:|---:|---:|---:|
| Computing and research | 0 | 1 | 9 | 0 |
| Mind and argument | 3 | 1 | 6 | 4 |
| Religion | 0 | 0 | 10 | 0 |
| Society | 1 | 1 | 8 | 2 |
| Language | 1 | 0 | 9 | 2 |
| Mathematics and science | 3 | 1 | 6 | 4 |
| Technology and practice | 1 | 0 | 9 | 1 |
| Arts | 1 | 2 | 7 | 1 |
| Literature | 1 | 1 | 8 | 2 |
| History and place | 0 | 2 | 8 | 0 |

Each band contains ten deliberately selected questions. The bands are
sampling labels. They cannot stand in for Dewey classification or
estimate the quality of a field as a whole. A new entry in a broad
subject can leave the exact question unanswered. For example, entries
on retreat and practice did little for #27 about two kinds of meditation.

## What the failures suggest

1. **Route a comparison by its subjects.** The statistics page
   *Pairing and within-pair differences* appeared among the first five
   for 30 of 40 distinctions, ten times at rank one. For #47 it led a
   list that included biblical glosses and bicameral agreement. The
   evidence about speech sounds was elsewhere. Look for a pair of
   concepts and the relevant senses before falling back to general
   terms such as “difference.” Retain the literal statistics reading
   for questions that really concern paired measurements.
2. **Lead with the evidence that distinguishes alternatives.** The new
   answer to #76 gives a reader something to inspect in the photo. The
   motion-blur entry explains the clue. A related recipe can then test
   how panning changes what stays sharp. In all 500 first-search slots,
   44 links led to Atlas recipes across 29 questions, excluding the
   index. None of those links earned credit for its particular question.
   Retries reached helpful recipes on #9 and #34. The study tested home
   search, so it cannot judge how well readers learn inside the Atlas.
3. **Make missing support visible.** The comparison in #27 retrieved
   chemical concentration. A reader needs to know which sense the
   book can support. Show the matched sense, evidence and limits. When
   those are missing, ask for a more specific reading or say the
   reference has a gap. Preserve plausible near misses for editorial
   review.
4. **Commission work against unanswered needs.** Prioritize reusable
   distinctions, such as training labels in #1 or the relation of
   meter, beat and tempo in #73. Decide separately whether questions
   such as why a novel was set in a particular year fit the intended
   scope. Keep all 100 in this regression set. Freeze a new external
   sample before evaluating any changes and run an observed reader
   study before claiming success with people.

### Alternate ranking

The prespecified BM25 comparison returned 11 direct, 14 partial and
75 misses on original titles. It recovered two direct answers (#57 and
#84) while losing two (#36 and #58). It recovered seven partials and
lost two. The same total of direct answers conceals a different set of
questions served. No production ranking weights changed.

## Evidence and limits

The [Stack Exchange API](https://api.stackexchange.com/docs/questions) supplied public titles. The source register contains the title, source, author, individual
license, API pool and position for each of 100 different public
accounts. No poster participated. Two comparisons, one meaning, one
application and the first eligible popular title came from each of
20 communities. Four of five selections per community were editorial.
The selector knew Lexicon. A standalone title can omit the writer's
actual intent.

I froze the inputs before running the queries. I pooled 1,675 unique
question–page pairs across the editions, retries and control, screened
them with ranks, methods and edition labels hidden, and looked beyond
this pool for additional support. I recorded a reason for every
question and 76 literal passage anchors for 37 questions before
tabulating the edition results. The checker verifies those anchors
against the running text of each relevant delivered edition. An anchor
locates a passage. It cannot by itself establish that the explanation
is correct. Reproduction checks the recorded judgments and arithmetic.

One AI reviewer set the requirements and judged the support. The
exercise does not independently verify factual truth, infer unique
human identities, predict traffic, measure comprehension, compare
human satisfaction, or test a generative answer service. It measures
what the pages returned by this reference could support under a
fixed budget. There is no independent second rating.

## Internal review against the project roles

| Review | Decision |
|---|---|
| Parliament · method and split | Retain the prespecified denominator, external questions, paired comparisons, ranking control and unfavorable results. Label the repair condition. The one-question direct gain is descriptive. |
| Editorial · practitioner and lexicographer | A single destination must meet the requirement. A title match and two disconnected fragments receive no direct credit. A change of sense needs a visible explanation. |
| Assurance · evidence and release | Preserve source attribution, the original archives, lock, ranked routes and passage anchors. Use the repaired copy internally. Independent review and publication remain open. |
| Stakeholders · owner and reference reader | Put working search first. Make the original query, result order, article, limits and retry inspectable. Use a fresh question set to assess any subsequent intervention. |

This review is an AI application of the roles. No human approval is
implied. The existing Wave 4 review records 56 historical review-digest
mismatches and three Windows Rust failures. This study grants no
waiver and changes no frozen import, reference entry or case.

The public repository is LEXICON. The product is Lexicon. The local
checkout can be `repos/knowledge-systems/factorium`. Formarium and
Factorium imports remain frozen.
