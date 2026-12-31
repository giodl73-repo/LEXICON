# Market concentration and the distribution of shares

Status: candidate anchor entry

## Orientation

Concentration measures summarize the distribution of shares across participants in a defined market. A leading-firms ratio adds specified shares. A Herfindahl-Hirschman index sums squared shares and therefore gives larger shares more influence. The scope and share units affect interpretation.

**How much of a defined market is held by a few participants?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `market-denominator` | Which sales or quantities are included? | total activity used to calculate shares |
| `participant-grouping` | Which businesses are treated as one? | rule for identifying distinct market participants |
| `leading-firm-ratio` | How many firms enter this summary? | sum of shares of a fixed number of leaders |
| `squared-share-index` | Are shares expressed as fractions or percentage points? | sum of squared market shares |
| `concentration-comparison` | Do the markets, periods and metrics match? | change measured on a common market definition |

## Root factorization

```text
market-concentration
  := total activity used to calculate shares
   x rule for identifying distinct market participants
   x sum of shares of a fixed number of leaders
   x sum of squared market shares
   x change measured on a common market definition
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Concentration and market power | features of competition | Start with shares and then examine alternatives, entry and conduct before inferring power. |

## Dependencies and stopping boundary

A distribution describes observations. A concentration measure summarizes the allocation of market activity. It supplies no independent test of competitive conduct.

## Selection procedure

**Worked example** · Three firms have shares of 50, 30 and 20 percent. The two largest account for 80 percent.

Squaring the percentage shares and summing gives 3,800 on the 10,000-point scale.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Industry profile | Calculate two measures from the same complete set of shares. |

## Failure signs

The index falls by a factor of ten thousand because the analyst switched from percentage shares to fractions.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Comparative Quantity](comparative-quantity.md)
- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)
- [Barriers to entry and feasible competition](entry-barrier.md)

## Sources and provenance

- [US Department of Justice, Herfindahl-Hirschman Index](https://www.justice.gov/atr/herfindahl-hirschman-index) · www.justice.gov
- [US Department of Justice, market definition](https://www.justice.gov/atr/merger-guidelines/tools/market-definition) · www.justice.gov
- [FTC and Department of Justice, Merger Guidelines 2023](https://www.ftc.gov/system/files/ftc_gov/pdf/2023_merger_guidelines_final_12.18.2023.pdf#page=41) · www.ftc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
