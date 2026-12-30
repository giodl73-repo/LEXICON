# Breadth-first search, depth-first search and shortest paths

Breadth-first search explores a graph in layers of increasing number of edges from a source. Depth-first search follows a branch until it must backtrack. Either can establish reachability. The first path found by depth-first search can be much longer than another.

## What counts as short?

A direct bus takes 45 minutes. A two-edge route takes 12 minutes and then 14, with no wait in this example. Breadth-first search finds a route with fewest edges. It would choose the direct ride. A shortest-time computation must add the edge costs and compare 45 with 26.

## When to change algorithms

With fixed nonnegative costs, Dijkstra’s algorithm can settle vertices in order of shortest distance. If a transfer requires a wait depending on arrival time, make the timing explicit in the model. A clever search over a graph that omits the wait still answers the wrong trip question.

## Change one thing

All travel times double and every edge still has the same cost as every other edge. Does breadth-first search lose its guarantee?

The number of edges still determines total cost. The route with fewest edges remains cheapest when each edge has the same positive cost.

## Follow the Tables

- [Network junctions and apparent crossings](../../../../tables/entries/network-junction.md) · `junction-node`
- [Directional travel costs and the return journey](../../../../tables/entries/network-direction.md) · `directional-cost`
- [Did the evening branch create a feasible trip for night-shift workers?](../../../../guides/atlas/follow-service-reach.md#last-return)

## Sources

- [Princeton Algorithms · Graph search](https://algs4.cs.princeton.edu/41graph/)
- [Princeton Algorithms · Weighted shortest paths](https://algs4.cs.princeton.edu/44sp/)
