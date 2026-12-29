# Big O, Big Omega and tight bounds

Time complexity relates a cost to input size. Big O gives an eventual upper bound up to a constant multiplier. Big Omega gives a lower bound in the same sense. Big Theta gives both. Each can describe a best, average or worst case once you name the function being bounded.

## A true description that hides information

A loop takes 3n + 7 steps for n records. From n = 7 onward the count lies between 3n and 4n, so the cost is Θ(n). Saying O(n²) is also true. It loses the fact that the growth is linear.

## Choose the case separately

A scan for the first red card can stop at the first card or inspect every card. The best case takes constant time, the worst grows linearly. An average needs a distribution of arrangements. Big O by itself specifies none of these arrangements.

## Change one thing

Can a quadratic routine beat a linear one on ten records?

Yes. Eventual bounds allow different constants and say little about a particular small input.

## Follow the Tables

- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](../../../../tables/entries/mathematical-relation-solving.md) · `mathematical-function`
- [Evaluation Measure, Scale, Criterion, and Score](../../../../tables/entries/evaluation-measure-scale-criterion.md) · `metric`

## Sources

- [University of Washington · Asymptotic analysis](https://courses.cs.washington.edu/courses/cse332/22au/lectures/Lecture03/Lecture03_ho.pdf)
