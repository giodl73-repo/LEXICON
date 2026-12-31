# Tree traversal and the moment of a visit

Status: candidate anchor entry

## Orientation

A depth-first walk can encounter a node several times. Preorder records it on entry. Postorder records it after all its child subtrees. Inorder on a binary tree records it between the left and right subtrees. Specify the order of siblings separately.

**Do I record a folder before its contents or after them?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `tree-root` | Where does this walk begin? | designated root |
| `child-order` | Which subtree is explored first? | order among children |
| `active-branch` | Which nodes are on the current path? | unfinished ancestors |
| `visit-phase` | At what stage is a node recorded? | entry, middle or exit |
| `subtree-completion` | Have all descendants been processed? | finished child work |

## Root factorization

```text
tree-visit-order
  := designated root
   x order among children
   x unfinished ancestors
   x entry, middle or exit
   x finished child work
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Encounter and visit | presence at a node | Ask which encounter triggers the requested action. Passing through a node need not record it. |

## Dependencies and stopping boundary

An ordered path can describe one branch. Traversal also places the return from that branch relative to its siblings.

## Selection procedure

**Worked example** · Box R contains box L holding a card C and then a box M. Read children from left to right.

Preorder records R, L, C, M. Postorder records C, L, M, R. The root moves from first to last without changing containment.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Tree sketch | Associate an output action with a particular moment in a walk. |

## Failure signs

A folder total is printed before the last child contributes its size.

## Cross-references

- [Decomposition Modes and Combination Contracts](decomposition-modes-combination-contracts.md)
- [State, Event, Transition, Process, and Lifecycle](state-event-transition-process-lifecycle.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Stacks, queues and the next removal](stack-queue-order.md)

## Sources and provenance

- [OpenDSA, tree traversals](https://opendsa-server.cs.vt.edu/ODSA/Books/CS3/html/BinaryTreeTraversal.html) · opendsa-server.cs.vt.edu
- [Princeton, binary search trees](https://algs4.cs.princeton.edu/32bst/index.php) · algs4.cs.princeton.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
