# Grain moisture and dry matter balance

Status: candidate anchor entry

## Orientation

On a wet basis the moisture fraction uses total mass as its denominator. Dry matter equals total mass times the fraction that is dry. Reporting both lots at a common moisture content separates water removal from other changes in mass.

**Could the change in grain weight be explained by water alone?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `wet-basis-moisture` | What share of the wet lot is water? | water mass divided by total mass |
| `dry-basis-moisture` | What is the water-to-solids ratio? | water mass divided by dry matter |
| `grain-dry-matter` | How much nonwater material is present? | mass remaining after accounting for moisture |
| `standard-moisture-mass` | What would the lot weigh at the specified water fraction? | equivalent mass at a reference moisture |
| `dry-matter-discrepancy` | Does a residual remain on the dry basis? | difference after water and transfers are reconciled |

## Root factorization

```text
grain-moisture-basis
  := water mass divided by total mass
   x water mass divided by dry matter
   x mass remaining after accounting for moisture
   x equivalent mass at a reference moisture
   x difference after water and transfers are reconciled
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Water shrink and dry matter loss | a lighter stored lot | Compare dry matter before and after storage under the same moisture convention. |

## Dependencies and stopping boundary

Mass fraction identifies the denominator. A grain comparison carries the measured fraction through a change in water content and checks conservation of the rest.

## Selection procedure

**Worked example** · A 900 kilogram lot at 20 percent wet-basis moisture contains 720 kilograms of dry matter. Later 800 kilograms at 10 percent also contains 720.

The 100 kilogram difference is consistent with water loss alone at the recorded precision.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Scale ticket | Retain moisture convention and a dry matter calculation beside both weights. |

## Failure signs

A ten percentage point moisture change is entered as a ten percent loss of grain mass.

## Cross-references

- [Amount, Concentration, and Composition](amount-concentration-composition.md)
- [Matter and Load Measure](matter-load-measure.md)
- [Physical loss and usable output after harvest](postharvest-loss.md)

## Sources and provenance

- [Iowa State Extension, calculating grain weight shrinkage from moisture loss](https://store.extension.iastate.edu/Product/nch61-pdf#page=1) · store.extension.iastate.edu
- [Purdue Extension, calculating grain weight shrinkage](https://www.extension.purdue.edu/extmedia/nch/nch-61.html) · www.extension.purdue.edu
- [Managing stored grain with aeration](https://extension.umn.edu/agriculture/crop-production/corn/managing-stored-grain-with-aeration) · extension.umn.edu

The example is synthetic. The choice of distinctions and their application are editorial.
