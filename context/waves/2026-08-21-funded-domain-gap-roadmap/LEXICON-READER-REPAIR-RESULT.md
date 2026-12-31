# Lexicon Reader · what two repairs changed

**Wave 4 internal candidate · 30 December 2026 UTC · sim-81**

The final **100 previously unseen questions** found **7 direct answers,
14 partials and 79 misses** among the first five groups. The previous
edition answered six of the same questions and helped partially on seven.
An extra search brought two more partials and no additional direct answers
in the revised book. The measured gain is one direct answer. This is
insufficient evidence of broad coverage.

**Proceed to a targeted Collection Wave 5.** All 200 development questions
now have direct answers at rank one. Preserve them as regression tests.
Use the [final 100 findings](../../../fixtures/lexicon-reader/next-work.tsv)
to commission work on missing mechanisms and overlooked destinations.
Any sample used for new development becomes familiar. Test the next
edition on another unseen sample, retaining these results.

## What a reader can do now

Open `START-HERE.html` in the extracted packet or go directly to
`lexicon/index.html`. Try *Type I and Type II Errors*. The first result
opens a [device example](../../../volumes/01-structure-quantity-choice/reader/statistics/test-errors.md).
One trial has no shift and can produce a false alarm. The other has a
specified shift and can miss it. The two rates concern different situations.
This was the one new direct answer on the final titles (#53).

The home search uses the book’s wording, headings and passages. It can show
which terms matched and which were absent. A reader can follow a sense or
worked case, inspect other readings, change a term or run the shorter query.
A word match, spelling suggestion or related link gets no credit on its own.
The product reads none of the study fixtures.

The book keeps all **800 canonical Tables, 185 recipes and 750 cases**.
Its companion now has **308 applied readings in 20 sections**. They add
explanations, counterexamples and questions about what would change an
inference. They link to Table senses 820 times and to cases 181 times.
The first repair added 180 readings, the second added 128. None count as
new Tables, recipes or cases. The normalized main text of all 1,023 shared
destinations survived the first repair and all 1,203 survived the second.

## Three separate sets

Each row below is a replay of the same 100 tasks across three editions.
Each cell gives **direct / partial / miss** using the full title and up to
five groups. The Windows search incident in the [original four archives](LEXICON-100-QUESTIONS-INCIDENT.md)
is preserved. Repaired sim-79 has working controls with the old index and
old ranking. It is the baseline here.

| Tasks | Repaired sim-79 | sim-80 | sim-81 | Status |
|---|---|---|---|---|
| First 100 | 11 / 9 / 80 | 100 / 0 / 0 | 100 / 0 / 0 | Familiar for both repairs |
| Second 100 | 2 / 3 / 95 | **3 / 14 / 83** | 100 / 0 / 0 | Unseen for sim-80, familiar for sim-81 |
| Final 100 | 0 / 3 / 97 | 6 / 7 / 87 | **7 / 14 / 79** | Unseen for sim-81 |

On the original set the first repair retained all 11 direct answers and
converted nine partials and 80 misses. It put 99 answers first. Its first
unseen test gained one direct answer with no losses and 99 ties. The
[follow-up plan](LEXICON-READER-FOLLOW-UP-PLAN.md) preserves all five
conditions for that repair. On the second set the final revision retained
the three direct answers and converted 14 partials and 83 misses once
those tasks were known. The new material alone with the older ranker
already gets all 100 of that set first. Changing the ranker alone leaves
that set at 3 / 14 / 83 in five groups.

A familiar score measures whether specific repairs survived. The change
from 3 on one unseen set to 7 on another compares different questions
and different sampling rules. It cannot measure improvement.

## Final 100 in detail

The first two sets included 40 distinctions each. The last has 8
distinctions, 8 meaning questions, 24 applications and 60 open questions.
It uses five eligible popular titles per community without quotas for
question type. See the [ordered selection record](../../../fixtures/lexicon-reader/third-lock.json)
and [frozen requirements](../../../fixtures/lexicon-reader/third-questions.json).

| Method | First result | First five | Short query only | Both searches |
|---|---|---|---|---|
| Repaired sim-79 | 0 / 2 / 98 | 0 / 3 / 97 | 0 / 5 / 95 | 0 / 5 / 95 |
| sim-80 | 4 / 7 / 89 | 6 / 7 / 87 | 7 / 8 / 85 | 7 / 8 / 85 |
| sim-81 search on sim-80 text | 4 / 7 / 89 | 6 / 7 / 87 | 7 / 8 / 85 | 7 / 8 / 85 |
| sim-80 search on sim-81 text | 5 / 10 / 85 | 7 / 14 / 79 | 7 / 16 / 77 | 7 / 16 / 77 |
| **sim-81** | 5 / 10 / 85 | 7 / 14 / 79 | 7 / 16 / 77 | 7 / 16 / 77 |
| BM25 on sim-81 text | 4 / 10 / 86 | 6 / 13 / 81 | 8 / 14 / 78 | 8 / 16 / 76 |

The default search gained one direct answer, lost zero and tied 99.
The ties include 78 misses in both books. Eight misses became partials.
One partial became a miss (#85, the character development question).
The characterization Table moved from fifth to seventh and returns at
third on retry. The final ranking change alone left the five-group totals unchanged.
The new material with the previous search reproduces the combined outcome.

With both queries the direct comparison is one gain, one loss and 98 ties.
The previously retrievable answer to #32 drops below budget on retry.
BM25 finds one more direct answer than sim-81 across both searches.
There is no basis here to claim a consistent ranking advantage.

### Separating coverage from retrieval

A wider search of the delivered text identified direct support for 10
questions, useful pieces for 22 more and none for 68. This search is
fallible. The wider figures never enter a search score.

| Disposition | Questions | What the evidence suggests |
|---|---:|---|
| Keep a direct hit | 7 | Retain #8, #14, #22, #51, #53, #78 and #84 as regression examples. |
| Surface an existing answer | 3 | Test descriptions of nonpayment, spoken contrasts and editing a finished novel. |
| Complete a partial explanation | 22 | Test whether the missing step changes what the reader can decide. |
| Investigate scope or missing coverage | 68 | Decide which inquiries call for durable explanations and which belong with a specialist, source or local authority. |

- **#32.** The [public goods Table](../../../tables/entries/public-good.md)
  explains access without payment. In sim-80 it ranked sixth on the
  title and fourth on retry. In sim-81 it fell to eleventh and sixth.
  BM25 retrieves it third on retry. Adding pages can crowd out an answer.
- **#48.** The [stress contrast](../../../tables/entries/english-stress-shift.md)
  shows why listening can reveal a distinction hidden by writing. It ranks
  tenth on the shorter search in sim-81 and fifth under BM25.
- **#82.** A writer who has finished a novel can
  [compare chronology with disclosure](../../../volumes/01-structure-quantity-choice/reader/writing/story-and-plot.md)
  or [test what a cut would lose](../../../volumes/01-structure-quantity-choice/reader/writing/detail-or-filler.md).
  Neither page appeared in the recorded title or retry lists for sim-81.
  A reader describes a stage of work while the headings describe techniques.
- **#58.** The [collision passage](../../../volumes/01-structure-quantity-choice/reader/physics/collision-accounts.md)
  explains conservation and two carts that stick. It leaves out the
  transfer needed to account for a billiard ball stopping on impact.
  Even promoting this page to first would leave only a partial answer.

### By subject

Each row contains ten titles. These are sampling groups, independent of
the provisional Dewey assignments. Small groups provide leads for an
editor and give no population estimate.

| Subject | sim-80 first five | sim-81 first five | Wider evidence |
|---|---|---|---|
| Computing and research | 1 / 1 / 8 | 1 / 2 / 7 | 1 / 4 / 5 |
| Mind and argument | 1 / 0 / 9 | 1 / 0 / 9 | 1 / 1 / 8 |
| Religion | 1 / 2 / 7 | 1 / 3 / 6 | 1 / 4 / 5 |
| Society | 0 / 0 / 10 | 0 / 1 / 9 | 1 / 1 / 8 |
| Language | 0 / 0 / 10 | 0 / 0 / 10 | 1 / 1 / 8 |
| Mathematics and science | 1 / 2 / 7 | 2 / 2 / 6 | 2 / 4 / 4 |
| Technology and practice | 0 / 0 / 10 | 0 / 1 / 9 | 0 / 1 / 9 |
| Arts | 1 / 0 / 9 | 1 / 2 / 7 | 1 / 2 / 7 |
| Literature | 1 / 1 / 8 | 1 / 0 / 9 | 2 / 1 / 7 |
| History and place | 0 / 1 / 9 | 0 / 3 / 7 | 0 / 3 / 7 |

## How the comparison was kept separate from development

The [first plan](LEXICON-READER-REPAIR-PLAN.md) followed the
[original simulation](LEXICON-100-QUESTIONS-RESULT.md). Across both
repairs the three sets use 300 distinct public Stack Exchange accounts,
a single English title per simulated task and no forum responses.
No questioner or reader participated. Licenses, display names, profile
links, post links and title sources accompany each task. Only selected
titles are included in the packet.

| Step | First repair | Final repair |
|---|---|---|
| Plan and source pool | `5c62c3c` | `d8a366e` |
| Clean product | `cd882b3` | `5dd32e1` |
| Freeze edition and familiar results | `47dd0a3` | `69ee619` |
| Freeze new titles, criteria, queries and skip log | `0cf8861` | `c740382` |
| Freeze new review before scoring | `53f6594` | `34931b2` |

The new-sample logs explain 62 and 27 editorial skips respectively after
automatic exclusions. The final sample uses page three in vote order
from the [Stack Exchange question list](https://api.stackexchange.com/docs/questions).
Each title, requirement and retry of one to five title terms was locked
before its first scored search. No titles were replaced after retrieval.

One AI editor reviewed question–page pairs in path order for unseen
tasks, without showing ranks or methods. The two unseen pools contained
1,589 and 1,634 distinct pairs. Content may reveal that a page is new.
One destination must answer the central requirement on its own. Abstract
similarity earns nothing. Partial credit requires a particular usable
piece and a named limit. Each credit has an anchor in the rendered main
text. The original protocol allowed case-insensitive anchors. The replay
displays the page’s actual case. This evaluates support in the book.
Independent verification of accuracy and reader comprehension is pending.

The [summary](../../../fixtures/lexicon-reader/summary.json) contains
all four budgets, matched direct wins, losses and ties plus the full
three-by-three transitions. The [score ledger](../../../fixtures/lexicon-reader/outcomes.tsv)
gives 11,200 individual outcomes over the two studies. Each search
groups at most 20 matching records and opens up to the first five main
destinations. Both searches take the best single grade. Controls cross
the old and new search and material, with BM25 on the expanded material.
The [replay guide](../../../fixtures/lexicon-reader/README.md) describes
verification and the separation between the archive and the live checkout.

## Results review under the role files

| Group | Decision |
|---|---|
| Parliament | Accept completion of both development repairs and the narrow one-answer unseen gain. Reject a broad claim about expected reader success or superior ranking. The short-query loss is material. |
| Editorial | Retain the lesson on statistical errors. Require a missing mechanism or a concrete change of decision before commissioning an additional page. Look for a different reader formulation that would use it. |
| Assurance | Keep the final sample closed to further tuning in this delivery. Retain the adverse BM25 comparison, historical incident, unmatched questions and source limitations. One AI reviewer cannot provide independent assurance. |
| Stakeholders | The offline review opens on the final unseen result. Readers can inspect failed searches, the earlier edition, exact evidence, sources and limits, and can use the book on its own. |

Chromium matched 2,600 typed searches and 1,000 direct search links over
both comparison runs, including repeated checks of shared conditions.
All 800 exact Table titles, 750 case titles and 308 reading titles led to
the right group first. The final render records 118,742 local site links
and zero missing targets. The Atlas check replayed 1,500 traces. The Wave 4
and Dewey checks preserved all 64 covered divisions.

The review displayed the saved grades for all 11,200 outcomes across 112
settings in Chromium. Repeating those comparisons at 11 widths from 320
to 1,520 pixels exercised narrow layouts and light and dark themes. The
local search and evidence links opened, the retrieval filter
isolated the expected IDs and a saved result link restored the task.
The 18 Python and 32 JavaScript regression tests passed.

The 632 reading references use 584 distinct URLs. Automated checks observed
457 HTTP 200 responses, one 202, six 203, 56 refusals (403), three rate
limits (429) and 61 requests without an HTTP status. These observations
do not establish continuing access or editorial accuracy. The reader can
use all local prose without fetching an external reference.

## Scope of the next decision

The [collection program](LEXICON-COLLECTION-PROGRAM.md) has **200 Tables,
65 recipes and 250 cases** left to reach 1,000 / 250 / 1,000. In the
[Wave 4 accounting](LEXICON-COLLECTION-WAVE-4-RESULT.md), 165 of those
Table openings fall in 000, 100, 500 and 600. Start with transferable
reader problems. For example, compare how an error is detected, what
record supports that diagnosis and which intervention the evidence
justifies. Reuse the existing Table if the problem is one of wording.
Separate genuinely new concepts from teaching examples before counting.

This repair adds no Wave 5 entities and authorizes no release. The
[previous release review](LEXICON-COLLECTION-WAVE-4-ROLES-REVIEW.md)
still reports 56 historical binding mismatches and three Windows Rust
failures. Independent review and real reader observations remain open.

The public repository is LEXICON. The product is Lexicon. The local
checkout may be `repos/knowledge-systems/factorium`. Historical Factorium
and Formarium imports remain frozen.
