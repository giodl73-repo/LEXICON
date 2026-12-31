# Internal mobility, reassignment and promotion

Status: candidate anchor entry

## Orientation

Internal mobility concerns movement within an organization. A new assignment can alter function, grade, location or responsibility without an exit from the employer. Distinguish temporary cover from a recorded move and check which level the reporting system tracks.

**Which position changed while the employment relationship continued?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `origin-position` | What job was the person leaving? | post held before the movement |
| `destination-position` | Which new role was taken up? | post held after the movement |
| `lateral-movement` | Does the grade remain constant? | change without the specified rise in level |
| `promotion-movement` | Which classification establishes advancement? | transition to a designated higher level |
| `assignment-duration` | When does the arrangement end? | temporary or continuing status of the move |

## Root factorization

```text
internal-mobility
  := post held before the movement
   x post held after the movement
   x change without the specified rise in level
   x transition to a designated higher level
   x temporary or continuing status of the move
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Change of title and internal movement | edits to a personnel record | Trace the old and new positions and the effective date before counting a transition. |

## Dependencies and stopping boundary

Organizational roles describe responsibilities. Internal mobility follows the same person between positions. A change in grade alone may reflect reclassification of a post.

## Selection procedure

**Worked example** · A librarian moves from acquisitions to cataloging at the same grade for the same employer.

Record a lateral move under a position-based measure. A promotion would require additional evidence.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Career history | Compare position identifiers as well as titles on both sides of the move. |

## Failure signs

Every departmental renaming is counted as a move by each employee.

## Cross-references

- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)
- [Labor status and job quality](labor-status-quality.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Job vacancies and active recruitment](job-vacancy.md)

## Sources and provenance

- [CIPD, succession planning](https://www.cipd.org/en/knowledge/factsheets/succession-planning-factsheet) · www.cipd.org
- [US Office of Personnel Management, promotions and reassignments](https://piv.opm.gov/policy-data-oversight/data-analysis-documentation/personnel-documentation/processing-personnel-actions/update95combinedchapter14.pdf#page=8) · piv.opm.gov
- [BLS, Job Openings and Labor Turnover Survey definitions](https://www.bls.gov/jlt/jltdef.htm) · www.bls.gov

The example is synthetic. The choice of distinctions and their application are editorial.
