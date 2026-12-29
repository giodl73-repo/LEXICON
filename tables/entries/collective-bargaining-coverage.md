# Collective bargaining coverage

Status: candidate anchor entry

## Orientation

Coverage describes workers whose terms are determined by a collective agreement under the measure being used. Establish the agreement's scope, timing and reference population. Coverage may extend to workers who are not members of the organization that negotiated it.

**Whose terms are covered by a collective agreement?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `bargaining-instrument` | Which instrument is in force for this measure? | agreement setting terms collectively |
| `agreement-population` | Which occupations or sites are included? | workers and jobs within the terms |
| `agreement-extension` | How did the agreement come to cover this group? | application beyond the original participants |
| `bargaining-eligibility` | Who enters the coverage denominator? | population defined as eligible for the measure |
| `coverage-proportion` | How many distinct eligible workers are covered? | covered employees as a share of the base |

## Root factorization

```text
collective-bargaining-coverage
  := agreement setting terms collectively
   x workers and jobs within the terms
   x application beyond the original participants
   x population defined as eligible for the measure
   x covered employees as a share of the base
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Agreement coverage and membership | relationships with collective representation | Check whether terms apply to a worker independently of whether that worker joined the organization. |

## Dependencies and stopping boundary

An agreement records a commitment between parties. Coverage asks how far its provisions extend for a specific population. It cannot show whether every term was observed.

## Selection procedure

**Worked example** · An agreement covers all twenty employees in a workshop, twelve of whom are members of the negotiating union.

Coverage can be twenty out of twenty even when membership is twelve out of twenty.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Bargaining register | Map each job to the agreement in force and count covered people once. |

## Failure signs

The analyst uses dues records as the only list of people whose terms were negotiated.

## Cross-references

- [Labor status and job quality](labor-status-quality.md)
- [Possession, Ownership, Property Interest, Agreement, Contract, Exchange, and Transaction](possession-ownership-property-interest-agreement-contract-exchange-transaction.md)
- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)
- [Union density and membership counts](union-density.md)

## Sources and provenance

- [ILOSTAT, industrial relations indicators](https://ilostat.ilo.org/databases/irdata/description/) · ilostat.ilo.org
- [ILOSTAT, collective bargaining coverage and inequality](https://ilostat.ilo.org/blog/beyond-the-numbers-exploring-the-relationship-between-collective-bargaining-coverage-and-inequality/) · ilostat.ilo.org
- [OECD, union membership and bargaining coverage](https://www.oecd.org/en/publications/membership-of-unions-and-employers-organisations-and-bargaining-coverage_fe47107c-en/full-report.html) · www.oecd.org

The example is synthetic. The choice of distinctions and their application are editorial.
