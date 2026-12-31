# Requests to reconsider school materials

Status: candidate anchor entry

## Orientation

A request for reconsideration raises a question under a selection policy. A committee can review a work and recommend an outcome. A later decision can affect classroom assignment, library availability or both, depending on its scope. Records of these stages support different claims.

**Did a request to review a book change its status in the school?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `materials-challenge` | What is the requester asking the school to reconsider? | request identifying an item and concern |
| `selection-policy-scope` | Which use of the item is under review? | collection or teaching use governed by the policy |
| `materials-review` | What evidence did the reviewers consider? | assessment under the institution's criteria |
| `review-recommendation` | Which action did the committee advise? | proposed outcome submitted for decision |
| `materials-disposition` | Where and for whom did availability or assignment change? | recorded decision and reach of the change |

## Root factorization

```text
school-materials-review
  := request identifying an item and concern
   x collection or teaching use governed by the policy
   x assessment under the institution's criteria
   x proposed outcome submitted for decision
   x recorded decision and reach of the change
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A challenge and a removal | a disputed work in a review register | Locate the authorized decision and check which use or collection it covers. |

## Dependencies and stopping boundary

Curriculum determines what is assigned for study. A reconsideration file documents a process that may address a specific assignment, an optional collection or another use. The applicable local procedure governs its effect.

## Selection procedure

**Worked example** · A group asks a school to replace a required reading. The school revises one assignment and retains the title for voluntary borrowing.

Report the assignment change and continuing library access as separate facts under this fictional procedure.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| School review register | Record the request, recommendation, final decision and affected use separately. |

## Failure signs

A request to reconsider one assignment is reported as a school-wide withdrawal.

## Cross-references

- [Education, Instruction, Curriculum, Learning Objective, and Educational Assessment](education-instruction-curriculum-learning-objective-educational-assessment.md)
- [Policy, Rule, Constraint, Decision, Review, Appeal, and Exception](policy-rule-constraint-decision-exception.md)
- [Reserved decisions and delegated implementation](reserved-decisions.md)

## Sources and provenance

- [American Library Association, formal reconsideration](https://www.ala.org/tools/challengesupport/selectionpolicytoolkit/formalreconsideration) · www.ala.org
- [American Library Association, reconsideration](https://www.ala.org/tools/challengesupport/selectionpolicytoolkit/reconsideration) · www.ala.org
- [American Library Association, guidelines for reconsideration committees](https://www.ala.org/tools/challengesupport/reconsiderationcommittees) · www.ala.org

The example is synthetic. The choice of distinctions and their application are editorial.
