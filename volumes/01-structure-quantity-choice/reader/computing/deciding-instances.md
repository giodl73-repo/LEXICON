# Undecidability, human reasoning and individual instances

Calling a decision problem undecidable rules out a single algorithm that always finishes with the correct answer for every permitted input. Humans and programs can solve individual instances. The words “every input” do crucial work.

## One easy instance of a hard question

Ask whether a program halts. A routine that immediately returns stops. An unconditional loop that repeats forever in the specified ideal machine does not. Reasoning about these two programs settles both cases. It leaves open what the same method would do on every other program and input.

## Three possible claims

A checker can decide a restricted language. A general analyzer can give reliable answers on some programs and report “unknown” on others. A person can discover a special proof for one difficult case. None supplies a terminating, correct yes-or-no procedure over the full domain. These observations also give no proof that people can exceed the power of general computation.

## Change one thing

A program has run for a million steps. Has a limit of a million steps decided whether it will ever finish?

That limit answers a bounded question. A program that stops one step later and one that runs forever would give the same observation.

## Follow the Tables

- [Validity, Soundness, Proof, Demonstration, and Refutation](../../../../tables/entries/validity-soundness-proof-demonstration-refutation.md) · `proof`
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](../../../../tables/entries/mathematical-relation-solving.md) · `solution`
- [Requirement, Specification, Verification, and Validation](../../../../tables/entries/requirement-specification-verification-validation.md) · `verification`

## Sources

- [Illinois · The halting problem](https://courses.grainger.illinois.edu/cs102/sp2026/text/halt.html)
- [Cornell · Scope of undecidability results](https://www.cs.cornell.edu/courses/cs2110/2022fa/lectures/undecidability/)
