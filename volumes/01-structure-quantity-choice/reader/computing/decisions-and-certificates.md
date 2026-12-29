# Complexity classes and the cost of checking

P and NP classify decision problems. P admits a polynomial-time decision algorithm. For NP, every yes instance has a certificate of polynomial length that a polynomial-time checker can verify, and every certificate for a negative instance must fail. Every problem in P also belongs to NP.

## A seating chart

Can every guest be assigned one of three tables so that certain pairs sit apart? A proposed seating chart lets a checker inspect the assignment and each listed pair. That explains why the decision problem is in NP. It gives no bound of the same kind on searching through all charts.

## Hard and complete

Under polynomial-time many-one reductions, an NP-hard problem is at least as hard as every problem in NP in a precise sense. Each can be transformed into it while preserving the yes or no answer. An NP-complete problem is both NP-hard and in NP. Membership and hardness require separate arguments.

## Change one thing

Does NP mean we have proved that no polynomial-time algorithm exists?

No. The letters refer to nondeterministic polynomial time. Whether P and NP are equal remains an open question.

## Follow the Tables

- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](../../../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) · `set-membership`
- [Validity, Soundness, Proof, Demonstration, and Refutation](../../../../tables/entries/validity-soundness-proof-demonstration-refutation.md) · `proof`
- [Evaluation Measure, Scale, Criterion, and Score](../../../../tables/entries/evaluation-measure-scale-criterion.md) · `criterion`

## Sources

- [Duke University · P, NP and polynomial reductions](https://courses.cs.duke.edu/compsci330/spring19/lecture23scribe.pdf)
