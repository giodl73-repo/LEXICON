# Absolute and relative gaps in service coverage

Status: candidate anchor entry

## Orientation

An absolute gap subtracts two coverage levels. A relative comparison divides one by another with an explicit reference. The direction of change can differ between the measures, and the result may also change when comparing unmet need instead of coverage.

**Did the coverage gap narrow on the chosen scale?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `coverage-groups` | Which two groups are being compared? | population categories and inclusion rules |
| `gap-reference` | Which group anchors the direction? | group serving as the denominator or baseline |
| `absolute-coverage-gap` | How many percentage points separate the groups? | difference on the coverage scale |
| `relative-coverage-ratio` | What fraction of the reference coverage was reached? | coverage of one group divided by a nonzero reference |
| `gap-trajectory` | Do absolute and relative comparisons agree about the change? | changes in the two measures over time |

## Root factorization

```text
service-coverage-gap
  := population categories and inclusion rules
   x group serving as the denominator or baseline
   x difference on the coverage scale
   x coverage of one group divided by a nonzero reference
   x changes in the two measures over time
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A narrowing ratio gap and a narrowing point gap | movement in two group rates | Calculate differences and ratios from both original pairs with the reference fixed. |

## Dependencies and stopping boundary

Equity concerns what differences are justified. A coverage gap describes a measured disparity under chosen boundaries and a scale. Its interpretation requires context about needs and barriers.

## Selection procedure

**Worked example** · Coverage rises from 20 to 50 percent in one group and from 40 to 80 in another.

The point gap widens from twenty to thirty. The first-to-second ratio rises from 0.50 to 0.625, closer to parity.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Equity report | Show both group levels with the difference, ratio and reference direction. |

## Failure signs

A shrinking relative gap is reported as a decline in the number of percentage points separating the groups.

## Cross-references

- [Equality, Equity, Fairness, Justice, and Desert](equality-equity-fairness-justice-desert.md)
- [Stratification and aggregation](stratification-aggregation.md)
- [Contact coverage and effective service coverage](service-coverage.md)

## Sources and provenance

- [WHO, national health inequality monitoring manual](https://www.who.int/docs/default-source/gho-documents/health-equity/handbook-on-health-inequality-monitoring/9-june-web-version-17136-national-health-inequality-monitoring-step-by-step-manual.pdf#page=37) · www.who.int
- [WHO, absolute and relative inequality](https://cdn.who.int/media/docs/default-source/gho-documents/health-equity/handbook-on-health-inequality-monitoring/health-equity-handbook-4-simplemeasures.pdf#page=4) · cdn.who.int
- [Define Stratification Scheme — The Measures Management System](https://mmshub.cms.gov/measure-lifecycle/measure-specification/develop-specification/stratification) · mmshub.cms.gov

The example is synthetic. The choice of distinctions and their application are editorial.
