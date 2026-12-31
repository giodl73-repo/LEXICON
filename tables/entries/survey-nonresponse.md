# Survey nonresponse and differential participation

Status: candidate anchor entry

## Orientation

Unit nonresponse removes an entire sampled unit from observation. Item nonresponse leaves particular answers unavailable. Bias depends on how response relates to the outcome as well as how many responses are missing. Adjustment depends on information about both groups.

**How could people who did not respond change a survey estimate?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `unit-nonresponse` | Who is absent from the respondent file? | eligible sampled units without a completed response |
| `item-nonresponse` | Which questions went unanswered? | missing answers within returned surveys |
| `response-propensity` | Which groups tend to respond less often? | variation in chances of replying |
| `nonresponse-bias` | How might participation relate to the outcome? | difference attributable to selective participation |
| `nonresponse-sensitivity` | Would a different pattern of unobserved replies change the conclusion? | range under plausible answers from missing groups |

## Root factorization

```text
survey-nonresponse
  := eligible sampled units without a completed response
   x missing answers within returned surveys
   x variation in chances of replying
   x difference attributable to selective participation
   x range under plausible answers from missing groups
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A low response rate and a large bias | many unanswered invitations | Compare respondent composition with the eligible sample and consider how the outcome may differ within groups. |

## Dependencies and stopping boundary

Frame omission precedes invitation. Nonresponse concerns eligible sampled people whose information remains unavailable despite selection. The bias question remains even when survey weights already match known totals.

## Selection procedure

**Worked example** · Of 100 day visitors and 100 evening visitors invited, 80 and 20 reply. The two responding groups give different average ratings.

Compute response separately for both groups. A combined estimate needs an argument about nonrespondents even after reweighting.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Survey response table | Show response patterns by group and by item before presenting adjusted totals. |

## Failure signs

A weighted result is called unbiased solely because the invitation totals are known.

## Cross-references

- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Stratification and aggregation](stratification-aggregation.md)
- [Survey weights and population controls](survey-weighting.md)

## Sources and provenance

- [NCHS, technical notes on summary health statistics](https://www.cdc.gov/nchs/data/nhis/SHS-Tech-Notes-508.pdf#page=4) · www.cdc.gov
- [NCHS, National Health Interview Survey description](https://ftp.cdc.gov/pub/Health_Statistics/NCHS/Dataset_Documentation/NHIS/2025/srvydesc-508.pdf#page=33) · ftp.cdc.gov
- [National Health Interview Survey (NHIS) - Health, United States](https://www.cdc.gov/nchs/hus/sources-definitions/nhis.htm) · www.cdc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
