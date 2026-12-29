# District magnitude and seats filled together

Status: candidate anchor entry

## Orientation

District magnitude counts seats allocated in one electoral district for a given election. The number can differ from a chamber's size, the number of candidates and even the full delegation when terms are staggered.

**How many representatives does a district elect in the same contest?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `seat-district` | Which area returns this group of representatives? | electoral area for the allocation |
| `joint-seat-count` | How many seats are available in this round? | number of seats jointly filled |
| `staggered-renewal` | Do all the positions come up at the same time? | subset of terms expiring together |
| `allocation-tier` | Are supplementary seats assigned in another tier? | level at which seats are distributed |
| `magnitude-distribution` | Does an average conceal single-member districts? | variation of seat counts among districts |

## Root factorization

```text
district-magnitude
  := electoral area for the allocation
   x number of seats jointly filled
   x subset of terms expiring together
   x level at which seats are distributed
   x variation of seat counts among districts
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| District magnitude and district population | quantities attached to an electoral area | Count seats in the particular allocation before dividing population by representatives. |

## Dependencies and stopping boundary

Territorial history identifies changes in area. Seat magnitude concerns the allocation made there. Its effect on representation depends on the formula, thresholds and votes.

## Selection procedure

**Worked example** · Two districts have populations of 30,000 and 45,000. The first elects three members together, the second one.

The magnitudes are three and one. Population order gives the opposite ranking.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| District map | Separate seats filled locally from seats assigned by a compensating tier. |

## Failure signs

The size of the entire assembly is used for every district.

## Cross-references

- [Political Representation, Constituency, Mandate, Delegation, and Election](political-representation-constituency-mandate-delegation-election.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Territorial boundary and boundary change](territorial-change.md)
- [Electoral threshold and eligibility for allocation](electoral-threshold.md)

## Sources and provenance

- [ACE Electoral Knowledge Network, district magnitude](https://www.aceproject.org/ace-en/topics/es/esd/esd02/esd02e/esd02e01) · www.aceproject.org
- [International IDEA, district magnitude and thresholds](https://www.idea.int/sites/default/files/publications/democracy-in-the-making-key-options-in-iraqs-democratization-proces.pdf#page=27) · www.idea.int

The example is synthetic. The choice of distinctions and their application are editorial.
