# Marketable yield and harvested area

Status: candidate anchor entry

## Orientation

Harvested yield relates collected output to an area. Marketable yield applies an acceptance rule to the output. The ranking of plots can change with grading, harvest frequency or the choice of planted versus harvested area.

**Which harvested quantity belongs in the yield comparison?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `gross-harvested-output` | What came off the plot? | all crop collected across the counted picks |
| `marketable-portion` | Which units qualify for the market comparison? | output meeting a specified sales standard |
| `harvested-area` | How much area contributed this output? | land represented by the collected crop |
| `marketable-yield-rate` | How many accepted units came from each hectare? | qualifying output per stated area |
| `picking-window` | Which picks entered the total? | harvest passes and their dates |

## Root factorization

```text
marketable-yield
  := all crop collected across the counted picks
   x output meeting a specified sales standard
   x land represented by the collected crop
   x qualifying output per stated area
   x harvest passes and their dates
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| High yield and high marketable yield | a large harvest | Apply the same grading rule to each plot, then divide qualifying output by comparable areas. |

## Dependencies and stopping boundary

A unit rate gives the arithmetic form. Marketable yield adds the eligible harvest stream and the land actually represented in the study.

## Selection procedure

**Worked example** · Two one-hectare plots yield 10 and 9 tonnes. The buyer accepts 7 and 8 tonnes respectively.

The second plot leads on marketable yield by one tonne per hectare although its gross yield is smaller.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Harvest trial table | List gross output, qualifying output, area basis and included picks. |

## Failure signs

A higher percentage accepted is assumed to guarantee higher qualifying output per hectare.

## Cross-references

- [Geometric Measure](geometric-measure.md)
- [Comparative Quantity](comparative-quantity.md)
- [Produce grades and lot acceptance](produce-lot-grade.md)

## Sources and provenance

- [Tomato Cultivar Evaluation: Marketable Yield](https://extension.psu.edu/tomato-cultivar-evaluation-marketable-yield) · extension.psu.edu
- [Science, Tomatoes, and How to Read a Table](https://extension.psu.edu/science-tomatoes-and-how-to-read-a-table) · extension.psu.edu
- [FAOSTAT, crop production, yield and harvested area](https://data.fao.org/catalog/iso/d24a448b-3b62-4c09-8c1d-4a39bb599876) · data.fao.org

The example is synthetic. The choice of distinctions and their application are editorial.
