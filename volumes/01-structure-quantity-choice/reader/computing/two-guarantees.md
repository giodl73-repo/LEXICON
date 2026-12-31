# Bicriteria approximation and the cost of a budget

A bicriteria approximation algorithm can give two guarantees together. One bounds the objective relative to a benchmark. The other bounds how far a resource allowance may stretch. Read both before using the result. Papers vary in their choice and ordering of the factors.

## A library network

Suppose the benchmark is the smallest total walking distance attainable using four pickup locations. An illustrative guarantee permits at most six locations and promises total distance at most twice the four-location optimum. The plan can use fewer than six. The distance guarantee still uses the original four-location problem.

## Which promise matters?

Allowing extra locations can make a tighter distance guarantee possible. The pair of bounds matters because opening a fifth location might require staff the library cannot supply. A deployment with a hard cap of four needs a solution that respects it. The published guarantee alone cannot certify that.

## Change one thing

A result uses five sites and beats the four-site optimum on distance. Has it disproved the optimum?

The two feasible sets differ. To contradict the original optimum, show the lower distance with four or fewer eligible sites under the original rules.

## Follow the Tables

- [Choice, Alternative, Criterion, Preference, Recommendation, and Selection](../../../../tables/entries/choice-alternative-selection.md) · `trade-off`
- [Policy, Rule, Constraint, Decision, Review, Appeal, and Exception](../../../../tables/entries/policy-rule-constraint-decision-exception.md) · `constraint`
- [Evaluation Measure, Scale, Criterion, and Score](../../../../tables/entries/evaluation-measure-scale-criterion.md) · `baseline`
- [Did the evening branch create a feasible trip for night-shift workers?](../../../../guides/atlas/follow-service-reach.md#last-return)

## Sources

- [APPROX/RANDOM · Approximation guarantees for k-median](https://drops.dagstuhl.de/storage/00lipics/lipics-vol207-approx-random2021/LIPIcs.APPROX-RANDOM.2021.4/LIPIcs.APPROX-RANDOM.2021.4.pdf)
- [Tel Aviv University · Bicriteria approximations for clustering](https://www.math.tau.ac.il/~michas/bicriteria.pdf)
