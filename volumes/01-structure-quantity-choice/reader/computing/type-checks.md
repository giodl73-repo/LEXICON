# Static types, dynamic types and inference

Static type checking uses the program before a particular run to reject certain operations. Dynamic checking tests the values actually encountered during execution. Type inference concerns where a type comes from. A compiler can infer a type without an explicit annotation.

## A path through a program

Imagine a quantity that may hold a number or the word “missing.” In a language that adds numbers only, a static checker may require a test separating the alternatives before addition. A dynamically checked program may add numbers successfully for a week and fail only on the first missing record.

## Do not classify by appearance alone

An assignment with no visible type can belong to a statically typed language that inferred a number. A program with extensive annotations may still check data at runtime. Specify the operation, the evidence the checker has and the moment it acts.

## Change one thing

Does successful compilation prove that every input can be divided safely?

The type “number” usually includes zero. Proving a nonzero divisor calls for a stronger condition or an appropriate check.

## Follow the Tables

- [Software Type, Value, and Function](../../../../tables/entries/software-type-value-function.md) · `type`
- [Software Type, Value, and Function](../../../../tables/entries/software-type-value-function.md) · `value`
- [Software Type, Value, and Function](../../../../tables/entries/software-type-value-function.md) · `function`

## Sources

- [University of Mississippi · Type system concepts](https://faculty.cs.olemiss.edu/~hcc/csci555/notes/TypeConcepts/TypeSystemConcepts.html)
