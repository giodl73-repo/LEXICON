# Radiocarbon age and calibrated calendar range

Status: candidate anchor entry

## Orientation

A conventional radiocarbon result uses a defined age scale whose reference year is 1950. A calibrated result relates that measurement to calendar time through an appropriate calibration curve. The supported calendar dates can occupy several intervals.

**How should a reported radiocarbon age enter a historical timeline?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `dated-carbon-event` | Which part of the material's history is being dated? | material and relevant carbon exchange |
| `conventional-radiocarbon-age` | What age did the laboratory report on the radiocarbon scale? | laboratory age and uncertainty |
| `calibration-curve-choice` | Which calibration reference applies? | material context and curve version |
| `calibrated-calendar-interval` | Which dates receive support after calibration? | calendar ranges and probability content |
| `archaeological-association` | What connects the dated material to the historical event? | sample context and target activity |

## Root factorization

```text
radiocarbon-chronology
  := material and relevant carbon exchange
   x laboratory age and uncertainty
   x material context and curve version
   x calendar ranges and probability content
   x sample context and target activity
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Conventional years BP and calendar years | an age before a reference year | Check the scale printed next to the result and identify the calibration procedure before putting it on a calendar axis. |

## Dependencies and stopping boundary

Historical dating reconciles sources. This entry follows the specific transition between radiocarbon reporting and a calendar range. A sample's relation to an occupation is an additional archaeological judgment.

## Selection procedure

**Worked example** · A catalog editor subtracts a conventional age of 900 BP from 1950 and prints a single calendar year.

Return to the reported uncertainty and appropriate calibration. Retain all supported ranges and their stated probability content.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Laboratory result | Carry the age scale, calibrated ranges and material context together. |

## Failure signs

The midpoint of two separated calendar ranges is printed as the most likely date.

## Cross-references

- [Chronology and contested dating](contested-dating.md)
- [Periodization and turning point](historical-periodization.md)
- [Tree-ring crossdating and the outermost ring](tree-ring-crossdating.md)

## Sources and provenance

- [Calculations and Results Format – AURORA](https://radiocarbon.alaska.edu/aurora-lab/results-and-corrections/) · radiocarbon.alaska.edu
- [Maxwell Museum, Calibration of radiocarbon ages to calendar years](https://maxwellmuseum.unm.edu/sites/default/files/public/technical-series/Tech-30-Piedras-Marcadas-Pottery.pdf#page=106) · maxwellmuseum.unm.edu
- [How Do Archeologists Date Sites and Artifacts? (U.S. National Park Service)](https://www.nps.gov/articles/000/how-do-archeologists-date-sites-and-artifacts.htm) · www.nps.gov

The example is synthetic. The choice of distinctions and their application are editorial.
