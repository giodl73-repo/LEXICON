# Could this really be the next item?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `replay-the-next-visit`

**For whom** · A reader checking a proposed order against a partial trace.

Reconstruct the eligible items after the last event. Apply the ordering rule to that set. Use any tie rule explicitly and leave genuinely interchangeable choices open.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Ready | Eligible items | includes | Proposed next item | — |
| Priority | Priority of the proposed item | matches | Priority due next | — |

**Where to stop** · An eligible item can be too early. Evidence about the next step alone cannot establish the entire history.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the repair crew start ticket Pine next?](#dispatch-order)

## Undo stack

**Is the move next under the requested removal rule?**

Draw and move are pending. Tint came later but has already been undone. The log numbers draw first and move second. The operator requests undo.

| Competing reading | Initially | After the change |
|---|---|---|
| The requested rule puts move next. | selected | rejected |
| A different change has priority. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Ready | draw, move | move | pass (unchanged) |
| Priority | second | second | pass → fail |

**Why these senses matter**

- Ready · [pending elements](../../tables/entries/stack-queue-order.md) — Only edits still in the stack can be undone.
- Priority · [stack top](../../tables/entries/stack-queue-order.md) — The second arrival is now the most recent remaining edit.
- Context · [queue discipline](../../tables/entries/bottleneck-queue.md) — The removal discipline determines how to read an arrival log.

**Initial reading** · Move is on top after tint leaves.

**Change one input** · The operator instead requests the first pending edit from a replay queue arranged in arrival order.

**Priority due next** · second → first. All other check inputs stay fixed.

**Revised reading** · Draw now comes first. The set of pending edits is unchanged.

Trace `undo-stack-initial` (complete) → `undo-stack-revised` (incomplete).

## Folder total

**Can the survey folder be totaled next?**

The root has ordered children survey and notes. Both child subtrees are complete but neither child total has been printed. The printer takes completed siblings in listed order.

| Competing reading | Initially | After the change |
|---|---|---|
| Survey may print next. | selected | rejected |
| Another total must precede survey. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Ready | survey, notes | survey | pass (unchanged) |
| Priority | first | first | pass → fail |

**Why these senses matter**

- Ready · [subtree completion](../../tables/entries/tree-visit-order.md) — Every descendant of survey has already supplied its value.
- Priority · [child order](../../tables/entries/tree-visit-order.md) — The order places survey before notes.
- Context · [ordered path](../../tables/entries/decomposition-modes-combination-contracts.md) — The walk and the printing step can follow different ordered paths.

**Initial reading** · Survey is complete and first among the two ready totals.

**Change one input** · A recovered manifest places notes before survey.

**Priority of the proposed item** · first → second. All other check inputs stay fixed.

**Revised reading** · Notes has printing priority despite both totals being available.

Trace `folder-total-initial` (complete) → `folder-total-revised` (incomplete).

## Layer frontier

**May the terminal be expanded next?**

The terminal waits at layer two. The interchange at layer one may already have been expanded. All other layer-one vertices are finished and the terminal heads layer two.

| Competing reading | Initially | After the change |
|---|---|---|
| The terminal can go next. | unresolved | rejected |
| An earlier layer still takes precedence. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Ready | terminal | terminal | pass (unchanged) |
| Priority | two | **unknown** | unresolved → fail |

**Why these senses matter**

- Ready · [breadth frontier](../../tables/entries/breadth-first-distance.md) — The terminal is in the frontier.
- Priority · [edge distance](../../tables/entries/breadth-first-distance.md) — The first unfinished layer depends on the interchange log.
- Context · [relational rank](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — Layer rank compares numbers of links from the same origin.

**Initial reading** · The terminal is waiting. Whether it is due remains open.

**Change one input** · A receipt shows the interchange is still waiting at layer one.

**Priority due next** · **unknown** → one. All other check inputs stay fixed.

**Revised reading** · Expand the interchange first to preserve breadth-first order.

Trace `layer-frontier-initial` (incomplete) → `layer-frontier-revised` (incomplete).

## Dispatch order

**Can the repair crew start ticket Pine next?**

Pine and Elm have both passed the intake step. The crew handles released tickets in order. Pine is second.

| Competing reading | Initially | After the change |
|---|---|---|
| The crew can start Pine now. | rejected | selected |
| Another released job comes first. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Ready | Pine, Elm | Pine | pass (unchanged) |
| Priority | second | first | fail → pass |

**Why these senses matter**

- Ready · [workflow](../../tables/entries/coordinated-work.md) — Release is the workflow condition for entering the crew queue.
- Priority · [queue discipline](../../tables/entries/bottleneck-queue.md) — The local dispatch rule takes the oldest release first.
- Context · [queue head](../../tables/entries/stack-queue-order.md) — A queue selects the oldest item among pending items.

**Initial reading** · Pine is ready but Elm goes first.

**Change one input** · The desk corrects the release times. Pine was released before Elm.

**Priority of the proposed item** · second → first. All other check inputs stay fixed.

**Revised reading** · Pine now satisfies both the intake and ordering rules.

Trace `dispatch-order-initial` (incomplete) → `dispatch-order-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
