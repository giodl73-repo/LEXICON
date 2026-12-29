# Ballot validity and contest-level vote counting

Status: candidate anchor entry

## Orientation

A submitted ballot can contain several independent choices. A contest allows a specified number of selections. Too many selections, an unused choice and a mark with unclear intent present different counting questions.

**When can a ballot contribute to one contest despite a problem in another?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `ballot-acceptance` | Has the ballot entered the count? | whole ballot eligibility for counting |
| `contest-mark` | What choice does the mark indicate? | selection read within one contest |
| `overvote` | Did this contest receive more selections than permitted? | selections exceeding the allowed number |
| `undervote` | Were fewer choices made than allowed? | available voting choices left unused |
| `contest-adjudication` | What treatment does the governing instruction specify? | application of the stated mark rule |

## Root factorization

```text
ballot-validity
  := whole ballot eligibility for counting
   x selection read within one contest
   x selections exceeding the allowed number
   x available voting choices left unused
   x application of the stated mark rule
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Overvote and undervote | selection count differs from the maximum | Compare the number of readable selections with the limit and apply the local treatment independently for each contest. |

## Dependencies and stopping boundary

A motion denominator identifies which votes enter a decision. Contest validity asks first which marks can supply votes. Officers resolve actual disputed marks under applicable instructions.

## Selection procedure

**Worked example** · A neighborhood election permits two selections for committee and one for chair. A paper shows one committee name and two chairs.

Under a rule excluding only overvoted contests, count the committee selection and set aside the chair contest.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Counting manual | Locate a defect at ballot or contest level before subtracting a vote. |

## Failure signs

One spoiled choice is silently subtracted from every contest total.

## Cross-references

- [Political Representation, Constituency, Mandate, Delegation, and Election](political-representation-constituency-mandate-delegation-election.md)
- [Quorum and voting thresholds](meeting-quorum.md)
- [Policy, Rule, Constraint, Decision, Review, Appeal, and Exception](policy-rule-constraint-decision-exception.md)
- [Voter turnout and the participation base](voter-turnout.md)

## Sources and provenance

- [Uniform Vote Count Standards](https://www.eac.gov/sites/default/files/document_library/files/FOCE.05.SOS-uniform-vote-count-2012.pdf#page=3) · www.eac.gov
- [US Election Assistance Commission, overvotes and undervotes](https://www.eac.gov/sites/default/files/document_library/files/2006_EAVS_Report_All_Chapters_1.pdf#page=28) · www.eac.gov
- [Glossary of Election Terms](https://www.eac.gov/sites/default/files/Glossary_of_Election_Terms_EAC.pdf#page=19) · www.eac.gov

The example is synthetic. The choice of distinctions and their application are editorial.
