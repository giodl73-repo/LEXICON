# Referendum questions and the meaning of a vote

Status: candidate anchor entry

## Orientation

A referendum asks voters to choose among written alternatives. The form can bundle measures, assume a baseline or obscure what a negative vote would retain. Vote totals inherit those restrictions.

**Which policy choices can a voter actually express on this ballot?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `referendum-electorate` | Whose responses enter the return? | people eligible to answer |
| `ballot-proposition` | What decision does approval authorize? | change formally put to a vote |
| `choice-baseline` | What follows a negative answer? | state retained if the proposal fails |
| `bundled-proposition` | Can a voter support one part and reject the other? | joint measures presented as one option |
| `question-testing` | Did readers understand both options as intended? | evidence of interpretation by intended voters |

## Root factorization

```text
referendum-question
  := people eligible to answer
   x change formally put to a vote
   x state retained if the proposal fails
   x joint measures presented as one option
   x evidence of interpretation by intended voters
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Approval of a package and approval of a component | positive vote on a combined text | Look for a separate response option before attributing support to one component alone. |

## Dependencies and stopping boundary

General choice theory identifies alternatives. This entry reconstructs the policy meaning available through the printed options. Word choice alone does not measure bias in a particular tally.

## Selection procedure

**Worked example** · A park proposal joins a playground to a parking charge and offers only yes and no.

A no vote cannot disclose which part, if either, the voter favored.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Ballot mockup | Write out the consequence of each mark and identify combinations the form excludes. |

## Failure signs

A campaign reports an independent mandate for every clause of a joint question.

## Cross-references

- [Choice, Alternative, Criterion, Preference, Recommendation, and Selection](choice-alternative-selection.md)
- [Political Representation, Constituency, Mandate, Delegation, and Election](political-representation-constituency-mandate-delegation-election.md)
- [Public consultation and participation](public-consultation.md)
- [Recall petition, removal vote and replacement](recall-procedure.md)

## Sources and provenance

- [Referendum question research](https://www.electoralcommission.org.uk/research-reports-and-data/referendum-question-research) · www.electoralcommission.org.uk
- [International IDEA, Direct Democracy Handbook](https://www.idea.int/sites/default/files/publications/direct-democracy-the-international-idea-handbook.pdf#page=26) · www.idea.int
- [Direct Democracy](https://www.idea.int/sites/default/files/publications/direct-democracy-primer.pdf#page=23) · www.idea.int

The example is synthetic. The choice of distinctions and their application are editorial.
