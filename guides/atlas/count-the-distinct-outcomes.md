# Will the pool of possibilities cover the request?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `count-the-distinct-outcomes`

**For whom** · A planner estimating how many distinct assignments, groups or options are available.

Specify what makes two outcomes different. Remove forbidden repetitions and duplicate descriptions, then compare the surviving count with the number required.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Identity | Rule used for distinctness | matches | Rule the task calls for | — |
| Supply | Number available | is at least | Number required | distinct outcomes |

**Where to stop** · The count establishes a numerical condition. Simultaneous feasibility, availability of a particular member and fairness of an allocation may require additional checks.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Desk assignments

**Can the club offer thirteen different two-role assignments?**

Four volunteers can each serve as reader or recorder. They cannot serve in both roles on one assignment. The list treats swapping jobs as a new arrangement.

| Competing reading | Initially | After the change |
|---|---|---|
| There are enough assignments. | rejected | selected |
| The club falls short. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Identity | ordered roles | ordered roles | pass (unchanged) |
| Supply | 12 | 13 | fail → pass |

**Why these senses matter**

- Identity · [position identity](../../tables/entries/ordered-selection.md) — The reader and recorder slots are distinct.
- Supply · [permutation total](../../tables/entries/ordered-selection.md) — Four choices followed by three yield twelve ordered pairs.
- Context · [positional index](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — Slot position changes what a person is asked to do.

**Initial reading** · Twelve falls one short of the request.

**Change one input** · A fifth fully eligible volunteer joins, giving five choices followed by four.

**Number available** · 12 → 20. All other check inputs stay fixed.

**Revised reading** · Twenty assignments cover the request without double duty.

Trace `desk-assignments-initial` (incomplete) → `desk-assignments-revised` (complete).

## Trio cards

**Can a teacher print ten distinct trio cards from five singers?**

Each card lists three different singers with no assigned roles. Reordering names changes nothing. The class has five singers.

| Competing reading | Initially | After the change |
|---|---|---|
| The pool covers ten cards. | selected | rejected |
| There are too few trios. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Identity | same members | same members | pass (unchanged) |
| Supply | 10 | 10 | pass → fail |

**Why these senses matter**

- Identity · [order invariance](../../tables/entries/unordered-selection.md) — The task counts groups and ignores order within each group.
- Supply · [combination total](../../tables/entries/unordered-selection.md) — Five times four times three divided by six gives ten.
- Context · [mathematical set](../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) — A set ignores the order of its members.

**Initial reading** · Exactly ten trios are possible.

**Change one input** · One singer leaves the class. Four singers remain and each trio is identified by the one left out.

**Number available** · 10 → 4. All other check inputs stay fixed.

**Revised reading** · Only four cards are now possible.

Trace `trio-cards-initial` (complete) → `trio-cards-revised` (incomplete).

## Festival badges

**Are thirty different performers available for the opening?**

The choir lists twenty performers and the orchestra fifteen for the same afternoon. Six verified identities occur on both lists. Each performer counts once.

| Competing reading | Initially | After the change |
|---|---|---|
| At least thirty different people are available. | rejected | selected |
| The lists overlap too much. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Identity | one per person | one per person | pass (unchanged) |
| Supply | 29 | 30 | fail → pass |

**Why these senses matter**

- Identity · [union target](../../tables/entries/inclusion-exclusion-count.md) — The opening counts distinct performers regardless of instrument or part.
- Supply · [overlap adjustment](../../tables/entries/inclusion-exclusion-count.md) — The union is twenty plus fifteen minus six.
- Context · [duplicate target](../../tables/entries/record-deduplication.md) — The check counts people, including those who share a name.

**Initial reading** · The joint roster falls one person short.

**Change one input** · The registrar corrects two false matches. The overlap is four, leaving 31 individuals.

**Number available** · 29 → 31. All other check inputs stay fixed.

**Revised reading** · The revised roster clears the numerical requirement.

Trace `festival-badges-initial` (incomplete) → `festival-badges-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
