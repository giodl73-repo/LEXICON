# Recursion, tail calls and pending work

A recursive call is in tail position when its answer can pass straight back as the answer of the current call. Tail recursion leaves no calculation for that caller to perform after the recursive call returns.

## Follow a small sum

To sum 3, 2 and 1, an ordinary recursive step might return 3 plus the sum of 2 and 1. The caller still owes an addition. The step “return sum(2, 3)” can instead pass along the running total. Continue with sum(1, 5) and sum(0, 6). The base case returns 6.

## Space depends on the execution model

A language with proper tail calls, such as Racket, can reuse the continuation. An implementation that builds a fresh stack frame for each call can still run out of stack space. A growing accumulator can consume memory even when the control stack stays bounded. A loop can express the same state changes explicitly.

## Change one thing

A logging routine prints the result after each recursive call. Are those calls still in tail position?

Each caller must resume to print. Moving the print before the call can restore tail position, but it may change the order and content of the log.

## Follow the Tables

- [Software Type, Value, and Function](../../../../tables/entries/software-type-value-function.md) · `function`
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](../../../../tables/entries/mathematical-relation-solving.md) · `iteration`

## Sources

- [Racket Guide · Lists, iteration and recursion](https://docs.racket-lang.org/guide/Lists__Iteration__and_Recursion.html)
