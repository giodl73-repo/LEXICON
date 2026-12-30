# Encoding one out of n choices for a SAT solver

To encode exactly one of n choices for a SAT solver, put all the choice variables in one OR clause. For each distinct pair add a clause saying at least one of those two must be false. Conjoin the clauses. The first rules out zero choices. Any group of two or more contains a forbidden pair.

## Try to break the rule

A lamp has three mutually exclusive modes. Write the four clauses as `A ∨ B ∨ C`, `¬A ∨ ¬B`, `¬A ∨ ¬C` and `¬B ∨ ¬C`. Let B alone be true. It satisfies the long clause and the negative literal for A or C satisfies every pair clause.

## What the solver has to read

There are n(n − 1)/2 pairs. For 100 modes the construction uses 4,951 clauses in all. Encodings with extra variables can reduce the clause count. The smallest file need not be the fastest one to solve.

## Change one thing

The switch gains a fourth position called off. Can all three mode bits now be false?

Yes, if off means no mode is active. Remove the long clause and keep every pair clause. If off has its own bit, include that bit in an exactly-one rule on four positions.

## Follow the Tables

- [Exactly one choice in a Boolean formula](../../../../tables/entries/exactly-one-constraint.md) · `some-choice-clause`
- [Exactly one choice in a Boolean formula](../../../../tables/entries/exactly-one-constraint.md) · `pair-exclusion-clause`
- [Unique existence and different names](../../../../tables/entries/unique-existence.md) · `existence-witness`
- [Does this three-person roster accept precisely the single shifts?](../../../../guides/atlas/test-both-directions.md#desk-roster)

## Sources

- [Klieber and Kwon, selecting one in CNF](https://www.cs.cmu.edu/~wklieber/papers/2007_efficient-cnf-encoding-for-selecting-1.pdf)
- [Reencoding unique literal clauses](https://www.cs.cmu.edu/~mheule/publications/reorder-SAT25.pdf)
