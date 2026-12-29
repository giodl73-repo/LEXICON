# Factor interaction and conditional effects

Status: candidate anchor entry

## Orientation

An interaction means the effect of one factor depends on another on the chosen response scale. For two levels of each, a difference of differences compares two simple effects. A change of scale can change this summary.

**Does changing one factor have the same effect at both levels of another?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `factor-combination` | Which settings define a cell? | joint setting of the factors |
| `simple-effect` | What is the effect at this setting? | contrast at one fixed background level |
| `marginal-effect` | Which background mixture enters the average? | average over other settings |
| `interaction-contrast` | How far apart are the two effects? | difference between conditional contrasts |
| `interaction-scale` | On what scale is constancy being tested? | additive or relative comparison |

## Root factorization

```text
factor-interaction
  := joint setting of the factors
   x contrast at one fixed background level
   x average over other settings
   x difference between conditional contrasts
   x additive or relative comparison
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Interaction and a main effect | differences between response means | Compare the treatment contrasts at fixed settings before averaging them. Opposite effects can cancel in a marginal mean. |

## Dependencies and stopping boundary

Stratification supplies subgroup comparisons. Interaction asks about variation between those contrasts on a declared scale. An observed difference also needs an uncertainty assessment.

## Selection procedure

**Worked example** · On matte paper a coating adds two gloss units. On polished paper it adds seven.

On the additive scale the contrast differs by five units. Keep the two starting values if a relative comparison is requested.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Table of treatment averages | Recover the contrast between the contrasts. |

## Failure signs

A small average change is taken to mean that neither surface responds.

## Cross-references

- [Experimental manipulation and observational comparison](experimental-comparison.md)
- [Stratification and aggregation](stratification-aggregation.md)
- [Prediction interval and individual response](prediction-interval.md)

## Sources and provenance

- [Interaction effects matrix plot](https://www.itl.nist.gov/div898/handbook/pri/section5/pri594.htm) · www.itl.nist.gov
- [A Glossary of DOE Terminology](https://www.itl.nist.gov/div898/handbook/pri/section7/pri7.htm) · www.itl.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
