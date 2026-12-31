# Quicksort, mergesort and the cost of a comparison

Quicksort can be fast on arrays because partitioning scans the data with little extra storage. Good partitions keep the expected comparison count near n log n under standard randomization assumptions. Its practical advantage depends on the implementation, input and cost being measured.

## Watch the pivot

Partition around a pivot, then sort the smaller ranges. If almost every split peels off only one item, the total work can grow quadratically. Randomizing the pivot reduces exposure to an unlucky fixed order. A three-way partition can keep a large block of equal keys out of the recursive calls.

## When the alternative wins

A conventional stable mergesort preserves the order of books that share a publication year and offers an n log n worst-case comparison bound at the cost of auxiliary array space. Tiny ranges can favor insertion sort. Benchmark realistic records and comparison costs, including any requirement to preserve ties.

## Change one thing

The input is already sorted and the first element is always the pivot. What changes?

With distinct keys and ordinary two-way partitioning this can produce a succession of extremely unbalanced partitions. A favorable average on shuffled data no longer predicts this run.

## Follow the Tables

- [Evaluation Measure, Scale, Criterion, and Score](../../../../tables/entries/evaluation-measure-scale-criterion.md) · `evaluation-scale`
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](../../../../tables/entries/mathematical-relation-solving.md) · `iteration`

## Sources

- [Princeton Algorithms · Quicksort](https://algs4.cs.princeton.edu/23quicksort/index.php)
- [Princeton Algorithms · Running times and memory](https://algs4.cs.princeton.edu/cheatsheet/)
- [Princeton Algorithms · Sorting applications](https://algs4.cs.princeton.edu/25applications/index.php)
