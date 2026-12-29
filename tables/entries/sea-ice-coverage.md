# Sea ice concentration, area and extent

Status: candidate anchor entry

## Orientation

Concentration describes the fraction of a cell covered by sea ice. Area adds the ice-covered fractions of cells under the chosen convention. Extent counts the full area of cells meeting a threshold. Both differ from volume, which also requires thickness.

**Why can the area of sea ice fall while its extent stays constant?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `ice-concentration` | How much of this cell is ice-covered? | fraction of a cell covered by ice |
| `ice-inclusion-threshold` | Which cells qualify for the index? | minimum concentration and inclusion convention |
| `sea-ice-extent` | How large is the included grid footprint? | full area of qualifying cells |
| `sea-ice-area` | How much surface is covered by the ice itself? | concentration-weighted cell areas |
| `sea-ice-volume` | How much three-dimensional ice is present? | covered area and thickness |

## Root factorization

```text
sea-ice-coverage
  := fraction of a cell covered by ice
   x minimum concentration and inclusion convention
   x full area of qualifying cells
   x concentration-weighted cell areas
   x covered area and thickness
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Ice area and extent | surface coverage measured in square kilometers | Lower the concentration of a cell while keeping it above the threshold. Its area contribution decreases while its full extent contribution remains. |

## Dependencies and stopping boundary

Geometric measure defines area. This entry specifies which parts of a partially covered cell count. A climate departure additionally requires a matched seasonal baseline.

## Selection procedure

**Worked example** · Two cells of 100 square kilometers have concentrations of 80 and 30 percent. Both qualify under a 15 percent threshold.

Extent is 200 square kilometers and ice area is 110. If the second concentration falls to 20 percent, area falls to 100 while extent stays 200.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Polar coverage chart | Name the cell rule before comparing ice indices. |

## Failure signs

A decline in concentration is assumed to remove every affected cell from the extent calculation.

## Cross-references

- [Geometric Measure](geometric-measure.md)
- [Climate baseline and anomaly](climate-anomaly.md)
- [Land-cover transition matrix and net change](land-cover-transition-matrix.md)

## Sources and provenance

- [What is the difference between sea ice area and extent? — National Snow and Ice Data Center](https://nsidc.org/learn/ask-scientist/what-difference-between-sea-ice-area-and-extent) · nsidc.org
- [Quick Facts About Sea Ice — National Snow and Ice Data Center](https://nsidc.org/learn/parts-cryosphere/sea-ice/quick-facts-about-sea-ice) · nsidc.org
- [How thick is sea ice and how do we know? — National Snow and Ice Data Center](https://nsidc.org/learn/ask-scientist/how-thick-is-sea-ice) · nsidc.org

The example is synthetic. The choice of distinctions and their application are editorial.
