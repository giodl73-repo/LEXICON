# Employee turnover and separation rates

Status: candidate anchor entry

## Orientation

A turnover rate relates qualifying departures during a period to a workforce base. State the organizational boundary, separation types, period and denominator convention. A person moving between sites may count as a departure for a site and remain employed by the organization.

**Which departures enter the turnover rate for this organization?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `turnover-boundary` | Is this a site, department or employer? | unit from which a departure is counted |
| `separation-event` | When did the employee leave the unit? | end of an employment spell under the rule |
| `separation-reason` | Does the measure include quits, dismissals or other exits? | type of departure included |
| `employment-base` | Which employment counts enter the denominator? | workforce used to scale the flow |
| `turnover-period` | How long is the reporting period? | interval over which separations accumulate |

## Root factorization

```text
employee-turnover
  := unit from which a departure is counted
   x end of an employment spell under the rule
   x type of departure included
   x workforce used to scale the flow
   x interval over which separations accumulate
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Separation flow and workforce change | movements in headcount | Compare gross departures with net change after hires and other movements. |

## Dependencies and stopping boundary

A role identifies a position in an organization. Turnover measures exits relative to a workforce. Vacating a position need not end employment.

## Selection procedure

**Worked example** · A museum begins and ends the quarter with 50 employees. Four leave and four replacements start.

The departure rate is eight percent using an average of the two endpoint counts. Net headcount change is zero.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Personnel return | Reconcile departures and additions before interpreting an unchanged total. |

## Failure signs

The analyst declares turnover zero because the final headcount equals the opening count.

## Cross-references

- [Labor status and job quality](labor-status-quality.md)
- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Internal mobility, reassignment and promotion](internal-mobility.md)

## Sources and provenance

- [BLS, Job Openings and Labor Turnover Survey definitions](https://www.bls.gov/jlt/jltdef.htm) · www.bls.gov
- [CIPD, resourcing and talent planning survey](https://www.cipd.org/globalassets/media/knowledge/knowledge-hub/reports/resourcing-and-talent-planning-2020_tcm18-85530.pdf#page=38) · www.cipd.org
- [What is JOLTS? : U.S. Bureau of Labor Statistics](https://www.bls.gov/jlt/jltwhat.htm) · www.bls.gov

The example is synthetic. The choice of distinctions and their application are editorial.
