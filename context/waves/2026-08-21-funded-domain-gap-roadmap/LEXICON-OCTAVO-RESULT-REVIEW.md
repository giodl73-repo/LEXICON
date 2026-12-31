# What a reader can find from Folio

**30 December 2026 · sim-82 · internal result review**

Lexicon is the active product. Its public repository is `LEXICON`. A
historical local checkout is `repos/knowledge-systems/factorium`. Formarium
and Factorium imports are frozen.

## Finding

Folio is a good way into an entry when you know its name or can follow
a link. In its default Current view, all 100 new titles produced empty
lists. The reader requires every space-separated term to appear in catalog
metadata. In a live check, “Nash equilibrium” found one item. The complete
question about Nash equilibrium and Pareto efficiency found none. The entry
supplies a coordination game whose two meeting places give a counterexample.

The first five results from the Drive reader gave **5 direct answers**
to the 100 new titles. The book gave **4**. Drive found the four the book
found, plus a practical contrast between predicting and explaining. It
also lost several useful partial answers. The evidence is too small for a
general claim of superiority. A word-frequency baseline reached five
direct answers and more partials than either.

Keep the plain filter for a short phrase and offer a full question route
beside the edition. Use the [finder check](#separate-follow-up) below for
that route. The four entrances in the original comparison remain unchanged.

## Registered comparison

[Protocol and review](LEXICON-OCTAVO-PLAN-REVIEW.md) ·
[Evidence and replay](../../../fixtures/lexicon-octavo/README.md) ·
[All scored comparisons](../../../fixtures/lexicon-octavo/scores.json)

Each score is **direct / partial / miss** on 100 questions. The last column
shows empty lists on the title, on the retry and on both attempts, in that
order. An empty list is a miss. First means the first result for the full
title. Best of both means the strongest single page on either attempt.

### Fifth set · primary comparison

| Entrance | First | Title, five | Retry, five | Best of both | Empty |
| --- | ---: | ---: | ---: | ---: | ---: |
| Folio | 0 / 0 / 100 | 0 / 0 / 100 | 1 / 0 / 99 | 1 / 0 / 99 | 100 / 94 / 94 |
| Drive | 3 / 3 / 94 | 5 / 6 / 89 | 5 / 10 / 85 | 5 / 11 / 84 | 47 / 29 / 23 |
| Book | 3 / 8 / 89 | 4 / 9 / 87 | 4 / 9 / 87 | 4 / 9 / 87 | 0 / 0 / 0 |
| BM25 | 4 / 5 / 91 | 5 / 10 / 85 | 5 / 11 / 84 | 5 / 11 / 84 | 0 / 1 / 0 |

Drive improves on Book on questions 13 and 54 and loses on 2, 63, 88 and
98. Across both attempts the improved questions are 13, 48 and 54 with
no losses. None of these comparisons measures a reader's willingness to
try again. The shorter phrase is supplied by the reviewer.

### Fourth set · development evidence

| Entrance | First | Title, five | Retry, five | Best of both | Empty |
| --- | ---: | ---: | ---: | ---: | ---: |
| Folio | 0 / 0 / 100 | 0 / 0 / 100 | 0 / 0 / 100 | 0 / 0 / 100 | 100 / 96 / 96 |
| Drive | 1 / 9 / 90 | 2 / 10 / 88 | 2 / 13 / 85 | 2 / 13 / 85 | 32 / 31 / 22 |
| Book | 2 / 15 / 83 | 3 / 20 / 77 | 3 / 19 / 78 | 4 / 19 / 77 | 1 / 3 / 1 |
| BM25 | 1 / 10 / 89 | 2 / 18 / 80 | 3 / 19 / 78 | 3 / 20 / 77 | 0 / 2 / 0 |

Both original search methods reproduced their previous ranked lists at
this budget. The comparison also reproduced every earlier score for these
methods. No reclassification of a case supplied credit to a separate recipe.
Question 81 reached the direct page through the book retry. Question 100 had
an independently located page in the previous post-score inspection.
Neither page counts as a direct title hit on its earlier question.

## Separate follow-up

After scoring, the private Octavo publication added **FIND IN FOLIO.html**
as a separate local file. Its search alternates a weighted term ranking
with the sealed Lexicon algorithm running over the 2,650 registered works.
A plain-language guide can also appear above the list. Each suggestion has
a pinned reading, an entity link and a local reading fallback. The original
Drive reader and the Octavo bindings are unchanged.

[Known-page trace](../../../fixtures/lexicon-octavo/finder-check.json)

| Previously reviewed set | Known direct targets by question | First | Top five | Guide only |
| --- | ---: | ---: | ---: | ---: |
| Original | 100 | 95 | 100 | 0 |
| Second | 100 | 99 | 100 | 0 |
| Third | 100 | 93 | 100 | 0 |
| Fourth | 5 | 2 | 3 | 2 |
| Fifth | 5 | 3 | 5 | 0 |

The finder recovered a known page in its first five on **308 of 310**
controls. The remaining two came from the visible guide suggestion. This
is a regression check on known pages. It excludes 190 questions without
a previously identified direct page. It cannot establish a rate on new
questions. The search design was informed by the comparison and earlier
work on all five sets. Each of the five sets is now development evidence.

The two guides are directly usable in Folio under **Personal workspace →
Guided collections**.

1. **Who made the promise in the preface?** Step two opens *Implied author
   and authorial voice*. Contrast the narrator's praise of their own choices
   with the effects on other characters.
2. **Start a spatial data project in R**. Step one opens *Learning to handle
   spatial data in R*. The exercise reads a layer, checks its coordinate
   system and inspects a transformation.

## Editorial decision

The next writing work can begin with gaps that already have a useful
page. Extend the bounds reading with membership in a set of functions
and the intersection of both one-sided bounds. Show the choice of a table
in a file geodatabase beside the single-layer R example. Supply a name
and a close-observer example beside the witness who narrates a pilot's
story. Each change would need a new editorial check. No part of this
review edits the current edition.

## Result review

- **Parliament and benchmark consumer.** Record the null finding on the
  default Folio filter. Retain the paired earlier and new comparisons.
  The total of 2,536 reviewed question-page pairs comes from 1,263 earlier
  and 1,273 new pairs. They are repeated observations of some pages.
- **Reference architecture and lexicography.** A page must give enough
  context for the requested use. The meeting-place example qualifies
  without the word Pareto. Describing both inequalities of a tight bound
  earns partial credit when the requested set interpretation is absent.
- **Assurance and provenance.** One implementing assistant screened titles
  and text, inspected plausible passages and linked each positive grade
  to an exact excerpt. No independent assessment or observed readers.
  Treat the exercise on emptiness (30), explanatory models (54) and
  exposure priority (79) as candidates for independent review. Their
  concrete examples determine the grades. No Stack Exchange answers were
  collected for this review.
- **Product owner and delivery.** The Octavo registration and finder were
  published privately. The reviewed questions and scores remain in the
  local research worktree. Sharing, public release and another writing
  wave are separate decisions.
