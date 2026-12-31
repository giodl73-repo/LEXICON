# Recall petition, removal vote and replacement

Status: candidate anchor entry

## Orientation

A recall procedure can let electors seek an early end to a particular term. Petition qualification, the removal decision and selection of a successor are different events. Whether they share a ballot depends on the governing system.

**Which step in a recall process has the electorate reached?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `recall-target` | Which officeholder and term are at issue? | specified office and term |
| `recall-sponsorship` | Who can start a petition? | authorized initiators of the process |
| `signature-qualification` | Which signatures count toward calling a vote? | verified support meeting the local rule |
| `removal-decision` | What event actually ends the incumbent's tenure? | result required to end the term |
| `replacement-mechanism` | Is another decision needed to choose a successor? | rule for filling a resulting vacancy |

## Root factorization

```text
recall-procedure
  := specified office and term
   x authorized initiators of the process
   x verified support meeting the local rule
   x result required to end the term
   x rule for filling a resulting vacancy
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Calling a vote and removing an incumbent | stages in a recall process | Locate the event with the power to end the term under this charter. |

## Dependencies and stopping boundary

A general election changes officeholders on an election schedule. Recall concerns a challenge during a term. Specific grounds, deadlines and vote rules vary.

## Selection procedure

**Worked example** · A fictional union requires 200 valid signatures to schedule a recall ballot. It accepts 230 and schedules the ballot.

Report qualification for a vote. The incumbent has yet to face the removal decision.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Petition certificate | Trace verified signatures to the next authorized step. |

## Failure signs

An accepted petition is described as an election result.

## Cross-references

- [Political Representation, Constituency, Mandate, Delegation, and Election](political-representation-constituency-mandate-delegation-election.md)
- [Quorum and voting thresholds](meeting-quorum.md)
- [Political Power, Authority, Legitimacy, Influence, and Coercion](political-power-authority-legitimacy-influence-coercion.md)
- [Referendum questions and the meaning of a vote](referendum-question.md)

## Sources and provenance

- [Recall of State Officials](https://www.ncsl.org/elections-and-campaigns/recall-of-state-officials) · www.ncsl.org
- [The instruments of direct democracy](https://www.idea.int/news/instruments-direct-democracy) · www.idea.int
- [International IDEA, Direct Democracy Handbook](https://www.idea.int/sites/default/files/publications/direct-democracy-the-international-idea-handbook.pdf#page=26) · www.idea.int

The example is synthetic. The choice of distinctions and their application are editorial.
