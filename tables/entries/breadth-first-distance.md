# Breadth-first search and the fewest links

Status: candidate anchor entry

## Orientation

Start at distance zero and explore neighbors in successive layers. Mark vertices on discovery, append new ones to a queue and expand from its head. In an unweighted graph the first discovery of a vertex gives a path with the fewest edges from the start. Several paths can tie.

**When does the first route found use the fewest edges?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `search-source` | From which vertex do we count? | origin of the search |
| `breadth-frontier` | Which discovered vertices await expansion? | queue of pending vertices |
| `edge-distance` | How many edges lead to this vertex on a shortest route? | layer number |
| `discovery-parent` | Which vertex first exposed this neighbor? | one predecessor on a shortest path |
| `uniform-edge-cost` | Does each edge add the same amount to the objective? | condition for treating hops as cost |

## Root factorization

```text
breadth-first-distance
  := origin of the search
   x queue of pending vertices
   x layer number
   x one predecessor on a shortest path
   x condition for treating hops as cost
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Fewest links and least time | a preferred path | Check whether replacing one edge by two can reduce the total cost. |

## Dependencies and stopping boundary

Layers settle hop counts. A route with fewer links can cost more when travel times differ.

## Selection procedure

**Worked example** · A connects to B and C. B connects to D. C connects to D as well.

Expand both neighbors of A before expanding D. Either predecessor can yield the two-edge route. The tie says nothing about road speeds.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Network diagram | Justify the distance attached at discovery and delimit ties. |

## Failure signs

A router prices each rail connection as one minute because a search counted one edge.

## Cross-references

- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Decomposition Modes and Combination Contracts](decomposition-modes-combination-contracts.md)
- [Tree traversal and the moment of a visit](tree-visit-order.md)

## Sources and provenance

- [Cornell, shortest paths](https://www.cs.cornell.edu/courses/cs2110/2026sp/lectures/lec23/) · www.cs.cornell.edu
- [Princeton, undirected graphs](https://algs4.cs.princeton.edu/41graph/) · algs4.cs.princeton.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
