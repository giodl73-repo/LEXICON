# Exactly one choice in a Boolean formula

Status: candidate anchor entry

## Orientation

Give each candidate a Boolean variable. In conjunctive normal form one clause lists all the candidates with OR. For every distinct pair add a clause saying that at least one of the pair is false. The long clause rules out zero. The pair clauses rule out two and hence every larger set.

**How can a rule require one worker on a shift without allowing two?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `choice-literal` | Which variable records that a candidate is chosen? | Boolean indicator per option |
| `some-choice-clause` | Which clause fails when nobody signs up? | disjunction over all options |
| `pair-exclusion-clause` | Which simultaneous selections are forbidden? | negative clause for each unordered pair |
| `singleton-witness` | Does each permitted singleton satisfy every clause? | admission of each sole choice |
| `choice-encoding-size` | How many pairs does this version require? | quadratic pair count |

## Root factorization

```text
exactly-one-constraint
  := Boolean indicator per option
   x disjunction over all options
   x negative clause for each unordered pair
   x admission of each sole choice
   x quadratic pair count
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Some and exactly one | a nonempty selection | Look for the clause that fails when two eligible names are true. |

## Dependencies and stopping boundary

Satisfiability asks whether any assignment works. This constraint carves out all the singletons. Other encodings can trade auxiliary variables against clause count.

## Selection procedure

**Worked example** · A, B and C can cover a desk. The draft has the long clause plus the exclusions AB and AC.

Try B and C together. Add the clause “not B or not C” to close the sole missing pair.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Truth table | Explain why zero and multiple selections need different checks. |

## Failure signs

Each clerk is individually eligible, so the form accepts a double booking.

## Cross-references

- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Consistency, Contradiction, Satisfiability, and Completeness](consistency-contradiction-satisfiability-completeness.md)
- [Data validation rules and exceptions](data-validation-rule.md)
- [Decision algorithms and polynomial verification](decision-verifier.md)

## Sources and provenance

- [Klieber and Kwon, selecting one in CNF](https://www.cs.cmu.edu/~wklieber/papers/2007_efficient-cnf-encoding-for-selecting-1.pdf) · www.cs.cmu.edu
- [Reencoding unique literal clauses](https://www.cs.cmu.edu/~mheule/publications/reorder-SAT25.pdf) · www.cs.cmu.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
