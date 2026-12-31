# Building energy use intensity and floor area

Status: candidate anchor entry

## Orientation

Building energy use intensity divides a period's energy by a defined floor area. A site measure counts energy at the building, while a source measure can include upstream production and delivery. The area, use pattern and period matter as much as the unit label.

**Are two buildings using the same definition of energy per unit area?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `building-energy-boundary` | Which energy flows enter the building comparison? | site consumption or upstream energy basis |
| `floor-area-convention` | What area corresponds to the energy meters? | spaces counted in the denominator |
| `annual-building-use` | Is the whole reporting interval represented? | energy over the specified reporting year |
| `building-use-intensity` | How much energy corresponds to each square meter? | energy divided by the defined floor area |
| `occupancy-normalization` | How do usage patterns affect interpretation? | hours and activities represented in the comparison |

## Root factorization

```text
building-energy-intensity
  := site consumption or upstream energy basis
   x spaces counted in the denominator
   x energy over the specified reporting year
   x energy divided by the defined floor area
   x hours and activities represented in the comparison
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A low annual bill and low use intensity | a lower energy-related number | Separate prices from consumption and relate energy to the same area definition. |

## Dependencies and stopping boundary

Energy intensity applies to many services. A building comparison has a specific meter boundary and floor convention. A smaller intensity need not mean lower total consumption.

## Selection procedure

**Worked example** · A building uses 120,000 kilowatt-hours across 1,000 square meters. A second uses 180,000 across 2,000.

The intensities are 120 and 90 kilowatt-hours per square meter on a common annual site basis. The second total is larger.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Benchmarking sheet | Align the floor plan with the meter and year before dividing. |

## Failure signs

An unmetered annex is added to the denominator while the energy numerator stays with the main building.

## Cross-references

- [Energy service and conversion loss](energy-service.md)
- [Geometric Measure](geometric-measure.md)
- [Conductive heat rate and heat flux](conductive-heat-flux.md)

## Sources and provenance

- [What is Energy Use Intensity (EUI)? — ENERGY STAR](https://www.energystar.gov/buildings/benchmark/understand-metrics/what-eui) · www.energystar.gov
- [The Difference Between Source and Site Energy — ENERGY STAR](https://www.energystar.gov/buildings/benchmark/understand-metrics/source-site-difference) · www.energystar.gov

The example is synthetic. The choice of distinctions and their application are editorial.
