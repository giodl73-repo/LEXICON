# Job vacancies and active recruitment

Status: candidate anchor entry

## Orientation

A vacancy measure can require a specific unfilled job, availability for a start within a defined time and active recruitment. A budget authorization alone may lack those features. A snapshot of openings and a count of hires during a month measure different things.

**When is an unoccupied position counted as a job opening?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `unfilled-position` | Does a real opening exist on the date? | specific post without an incumbent |
| `start-horizon` | When could a new person start? | period within which work could begin |
| `active-recruitment` | Which recruitment activity is documented? | steps to find a candidate |
| `vacancy-reference-date` | Was the opening available on the reporting date? | time of the stock count |
| `vacancy-closure` | Was the post filled, withdrawn or frozen? | event removing the opening from the stock |

## Root factorization

```text
job-vacancy
  := specific post without an incumbent
   x period within which work could begin
   x steps to find a candidate
   x time of the stock count
   x event removing the opening from the stock
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Opening and hire | stages of finding a worker | Distinguish an unfilled post on the observation day from a start that took place during the period. |

## Dependencies and stopping boundary

Capacity describes potential resources. A vacancy count identifies positions satisfying a job-opening definition. It cannot directly quantify work left undone.

## Selection procedure

**Worked example** · An organization advertises one vacant position on three websites and freezes a second vacant post.

If the rule requires active recruitment and a near start, verify one opening and exclude the frozen post.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Recruitment register | Match each advertised job to the unfilled position and its date of availability. |

## Failure signs

The number of live advertisements is treated as the number of positions.

## Cross-references

- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Employee turnover and separation rates](employee-turnover.md)

## Sources and provenance

- [BLS, job openings and labor turnover questions](https://www.bls.gov/jlt/jltfaq.htm) · www.bls.gov
- [BLS, Job Openings and Labor Turnover Survey definitions](https://www.bls.gov/jlt/jltdef.htm) · www.bls.gov
- [What is JOLTS? : U.S. Bureau of Labor Statistics](https://www.bls.gov/jlt/jltwhat.htm) · www.bls.gov

The example is synthetic. The choice of distinctions and their application are editorial.
