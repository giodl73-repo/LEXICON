# Span of control and reporting lines

Status: candidate anchor entry

## Orientation

Span of control counts direct reporting relationships at a defined level and date. Project leadership, advice and indirect supervision can connect the same people in other ways. Choose a convention for shared reports and vacancies before comparing spans.

**How many people report directly to this supervisor?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `supervisory-position` | Which supervisor is under consideration? | role at the center of the count |
| `direct-reporting-line` | Who reports directly to this role? | immediate formal relationship |
| `indirect-supervisee` | Where does an intermediate reporting layer occur? | person connected through another supervisor |
| `shared-supervision` | How are dual assignments counted? | reporting to more than one manager |
| `span-count` | What total follows from the chosen rule? | number of direct reports within scope |

## Root factorization

```text
span-of-control
  := role at the center of the count
   x immediate formal relationship
   x person connected through another supervisor
   x reporting to more than one manager
   x number of direct reports within scope
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Team size and span | counts of people connected to a supervisor | Follow the first reporting link from each worker and stop at the next level. |

## Dependencies and stopping boundary

Authority identifies power to direct a decision. Span counts specified relationships. A large span alone does not establish excessive workload.

## Selection procedure

**Worked example** · A director supervises three leads. Each lead supervises four assistants.

The director has a direct span of three even though fifteen people sit below the director.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Organization chart | Mark direct links on a dated chart and flag every indirect or shared relationship. |

## Failure signs

An entire project mailing list is counted as the project lead's direct reports.

## Cross-references

- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)
- [Coordinated Work: Plan, Task, Milestone, Workflow, Coordination, and Recovery](coordinated-work.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Job rotation, enlargement and enrichment](job-rotation.md)

## Sources and provenance

- [Virginia Tech, structuring organizations](https://pressbooks.lib.vt.edu/fundamentalsofbusiness3e/chapter/chapter-9-structuring-organizations/) · pressbooks.lib.vt.edu
- [OpenStax, authority and organizational relationships](https://openstax.org/books/introduction-business-2e/pages/7-4-authority-establishing-organizational-relationships) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
