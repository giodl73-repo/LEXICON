# Inclusive or, exclusive or and unless

Status: candidate anchor entry

## Orientation

Inclusive or requires at least one true disjunct. Exclusive or also rules out their joint truth. In a common material reading, “P unless Q” requires P when Q is false, equivalent to inclusive P or Q. An understanding that Q prevents P adds a further restriction.

**Can both alternatives be true?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `first-disjunct` | What would make the first alternative true? | first component |
| `second-disjunct` | What would make the second true? | second component |
| `both-true-row` | What happens when both obtain? | diagnostic overlap |
| `neither-true-row` | What happens when both fail? | empty alternative test |
| `exception-reading` | Does the exception allow or prevent the usual outcome? | force of the exception |

## Root factorization

```text
inclusive-disjunction
  := first component
   x second component
   x diagnostic overlap
   x empty alternative test
   x force of the exception
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Inclusive and exclusive or | a single true alternative suffices | Try a reader who meets both conditions. The exclusive rule rejects that case. |

## Dependencies and stopping boundary

A false dilemma concerns missing possibilities. The connective concerns which combinations among the stated claims count as true.

## Selection procedure

**Worked example** · A notice asks for a phone number or an email address. The form accepts a visitor who enters both.

Use inclusive or. Add an explicit exclusion if exactly one contact channel is genuinely required.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Connective definition | Separate optional exceptions from mandatory exclusions. |

## Failure signs

A clerk discards a complete response because the writer supplied extra contact information.

## Cross-references

- [False dilemmas and the range of choices](false-dilemma.md)
- [Consistency, Contradiction, Satisfiability, and Completeness](consistency-contradiction-satisfiability-completeness.md)
- [Ambiguity and vagueness](ambiguity-vagueness.md)
- [Negation scope and De Morgan’s laws](negation-scope.md)

## Sources and provenance

- [Open Logic, truth-functional connectives](https://forallx.openlogicproject.org/bookml/Ch5.html) · forallx.openlogicproject.org
- [Vermont, Boolean logic](https://www.uvm.edu/~cbcafier/cs-fundamentals/05_logic/boolean_logic.html) · www.uvm.edu
- [Fordham, structures of computer science](https://www.dsm.fordham.edu/~agw/structures/handouts/ch03.pdf) · www.dsm.fordham.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
