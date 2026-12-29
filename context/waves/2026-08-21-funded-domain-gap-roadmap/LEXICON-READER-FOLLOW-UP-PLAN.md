# Reader follow-up · close the second set of gaps

**Commission and first repair review · 2026-12-29**

The [original repair](LEXICON-READER-REPAIR-PLAN.md) has an answer on
each of its 100 development titles. The [next 100](../../../fixtures/lexicon-reach/fresh-questions.json)
tell a different story. We locked the edition, then the tasks, then
the reviews and only then revealed the ranks. The table shows direct,
partial and missed questions among all 100 titles. One good page must
stand on its own. “Both” allows a second search with title words.
The five groups are taken after grouping up to 20 returned records.

| Set and method | First | Five | Short query | Both |
|---|---|---|---|---|
| Original · repaired sim-79 | 6 / 5 / 89 | 11 / 9 / 80 | 12 / 13 / 75 | 12 / 13 / 75 |
| Original · new ranking alone | 10 / 8 / 82 | 12 / 17 / 71 | 12 / 18 / 70 | 12 / 18 / 70 |
| Original · expanded publication alone | 86 / 2 / 12 | 95 / 0 / 5 | 98 / 0 / 2 | 99 / 0 / 1 |
| Original · sim-80 | 99 / 0 / 1 | 100 / 0 / 0 | 100 / 0 / 0 | 100 / 0 / 0 |
| Original · BM25 on expanded material | 95 / 0 / 5 | 99 / 0 / 1 | 99 / 0 / 1 | 100 / 0 / 0 |
| Second · repaired sim-79 | 0 / 1 / 99 | 2 / 3 / 95 | 2 / 5 / 93 | 2 / 5 / 93 |
| Second · new ranking alone | 1 / 5 / 94 | 2 / 7 / 91 | 2 / 7 / 91 | 2 / 7 / 91 |
| Second · expanded publication alone | 1 / 4 / 95 | 3 / 6 / 91 | 4 / 11 / 85 | 4 / 11 / 85 |
| Second · sim-80 | 1 / 12 / 87 | 3 / 14 / 83 | 3 / 14 / 83 | 3 / 14 / 83 |
| Second · BM25 on expanded material | 2 / 7 / 91 | 2 / 16 / 82 | 2 / 17 / 81 | 2 / 18 / 80 |

The original title comparison gained 89 direct answers and retained
11. The unseen comparison gained one direct answer (#5), retained two
(#83 and #93), converted 11 misses to partials and retained three
partials. There were no direct losses. That leaves 99 ties for direct
credit, including 83 misses in both editions. The five-group budget
missed a broader answer on independent trials (#52) that the old
ranker on the expanded publication could reach on retry. Even across
the wider screening only four questions had direct support identified.
That search is fallible. It cannot prove the absence of an answer.

Across 40 distinctions in each set, the unrelated paired-measurement
page went from 30 and 25 appearances respectively among the first
five groups to zero in both. Removing a distracting result does not
supply a missing distinction. The new ranker also sometimes finds a
partial discussion ahead of a complete one. Keep the baseline, the
two control runs and the poor results. Treat both 100s as development
data for the next repair. The review covered 1,587 and 1,589 distinct
question–page pairs respectively, plus wider searches. No forum answers
were consulted for scoring. One AI reviewer supplied the editorial
judgments. The authors of the posts did not participate.

## Additional internal repair in sim-81

1. Preserve the 800 canonical Tables, 185 recipes, 750 cases and 180
   existing readings. No Collection Wave 5 work is commissioned here.
   Keep the previous sites intact. Close the newly identified gaps with
   reusable explanations, alternative readings and counterexamples inside
   the book. Check near neighbors and the reverse direction of comparisons.
   Attribute evidence for the particular claims, including where the
   answer is uncertain, depends on local policy or challenges the premise.
   Prefer an honest miss to lowering a requirement.
2. Keep search independent of evaluation inputs. In particular, make
   thin evidence intelligible in the result list. Support inspection of
   individual terms and of the actual evidence. Check incomplete matches
   on descriptions, proper names and comparisons. Keep exact titles and
   sense, recipe and case routes intact. Preserve the same search budget.
3. Reproduce both prior sets under the final search, the previous
   search on the new material, the final search on the earlier material
   and BM25. Preserve previous grades and examine additional material
   on its merits. Never use two partial pages to pass a question. The
   first edition in which a question was unseen remains visible after
   the repair. Develop against these two sets only.
4. Leave the [third queue](../../../fixtures/lexicon-reader/pools.json)
   closed until the final product, both earlier sets and the rendering
   are locked. This last, broader check asks what happens without
   prioritizing comparisons and definitions. Use only page three of
   the [popular questions endpoint](https://api.stackexchange.com/docs/questions),
   100 titles per community ordered by votes. The 20 popular queues
   were all captured. Two preliminary comparison queues were also saved
   before the quota reserve was reached. They are outside the sampling
   frame and have not been examined. Exclude prior pool IDs and titles,
   prior authors and duplicate tasks. Use the first five eligible posts
   per community, in API order, one distinct account per post across all
   300. Apply the [same exclusions](LEXICON-100-QUESTIONS-PLAN.md).
   No task-type quotas or preference for Lexicon subjects. Record all
   skips preceding the selected posts and label task type descriptively
   after selection. Record source, credit, requirement and 1–5 word
   title-term retry before retrieval.
5. Compare the same third 100 in repaired sim-79, sim-80, sim-81, the
   two crossed sim-80/81 conditions and BM25 on the final publication.
   Primary outcome is direct answers among five groups on the full title
   in sim-81 versus sim-80. Include sim-79 separately. For all methods,
   report first result, five groups, retry and union, wins, losses and
   ties. Use the same hidden-order review and literal passage rules,
   without awarding credit for related links, external sources, unreturned
   text, or unsupported domain knowledge. No comparison of different
   samples estimates a change in ability. The final 100 will remain
   outside development for this delivery even if the result is poor.
6. Exercise the shipped search and local links in Chromium. Include
   replayable comparison data and a portable, offline reader with
   per-question results, written limits and credits. Keep the release
   gates separate. No external distribution.

## Role review

| Group | Disposition |
|---|---|
| Parliament | The first fresh score is the warning against optimizing a fixed list. Preserve it and lock an independent final check. Describe changes on the same tasks only. |
| Editorial | The many adjacent matches make it especially important to identify the missing mechanism. The causal question in the second set reverses a familiar inference. A reader needs the reverse, too. |
| Assurance | Keep evidence and judgment separate. Retain adverse results, source qualifications and candidate status. Verify old pages, controls, new links and the serialized edition. |
| Stakeholders | A reader should see why an answer fits and be able to inspect a failed search. The opening view must disclose the result on new tasks even if familiar scores look better. |

This is an internal AI application of the role files. Independent review
is pending. The public repository is LEXICON, the product is Lexicon and
the local checkout can be `repos/knowledge-systems/factorium`. Historical
Factorium and Formarium imports remain frozen.
