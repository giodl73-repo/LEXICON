# Operators, functions and the order of evaluation

An operator is part of an expression’s syntax. A function is a callable value or named computation in many programming languages. The distinction is easiest to see when the two ways of writing a computation give the same result.

## Two ways to add

In Python, x + y uses an infix operator. After importing the operator module, operator.add(x, y) calls a function that requests the same addition. For numbers this may give a sum. For two strings it can concatenate them. The operand types help decide what addition does. A library can pass the function itself to another computation.

## Where the interchange fails

Precedence groups 2 + 3 * 4 as 2 + (3 * 4). A call uses its argument list to show grouping. Evaluation can differ too. A false first operand of Python’s “and” leaves the second expression unevaluated. An ordinary two-argument call evaluates both arguments before the function body runs. An operator spelled with a word can still have special evaluation rules.

## Change one thing

Can an ordinary call taking two already computed values skip the work of computing the second one?

That work has happened by the time the function starts. A different interface can accept a callable for the second argument and invoke it only when needed.

## Follow the Tables

- [Software Type, Value, and Function](../../../../tables/entries/software-type-value-function.md) · `function`
- [Software Type, Value, and Function](../../../../tables/entries/software-type-value-function.md) · `type`
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](../../../../tables/entries/mathematical-relation-solving.md) · `mathematical-function`

## Sources

- [Python reference · Standard operators as functions](https://docs.python.org/3.14/library/operator.html)
- [Python reference · Precedence and Boolean operations](https://docs.python.org/3.14/reference/expressions.html)
