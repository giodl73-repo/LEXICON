# Loop invariants, termination and correctness

A loop invariant is a claim that holds at each visit to a chosen point in a loop. To prove it, establish it initially and show that executing one iteration preserves it. To get a result, combine the invariant with the exit condition. To guarantee an answer, also establish termination.

## Find a running total

A counter i says how many prices have been processed. The invariant says the subtotal equals the sum of the first i prices. Initially both are zero. Adding the next price and increasing i by one restores the invariant. At i equal to the number of prices, the subtotal has the required meaning.

## Count what remains

For a fixed finite list the number of unprocessed prices falls by one on each iteration. It cannot fall below zero. This supplies the termination argument. Arithmetic precision is another assumption. If the subtotal can overflow, equality with the mathematical sum needs a separate justification.

## Change one thing

A revision leaves both the counter and subtotal unchanged on a zero price. Does the invariant detect the bug?

The invariant can hold indefinitely while the loop stalls. The argument about a strictly decreasing quantity is what fails.

## Follow the Tables

- [Validity, Soundness, Proof, Demonstration, and Refutation](../../../../tables/entries/validity-soundness-proof-demonstration-refutation.md) · `proof`
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](../../../../tables/entries/mathematical-relation-solving.md) · `iteration`
- [Requirement, Specification, Verification, and Validation](../../../../tables/entries/requirement-specification-verification-validation.md) · `verification`

## Sources

- [Cornell · Loop invariants and binary search](https://www.cs.cornell.edu/courses/cs2112/2017fa/lectures/lec_loopinv/)
