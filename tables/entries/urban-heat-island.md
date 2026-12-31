# Urban heat island and reference-site contrast

Status: candidate anchor entry

## Orientation

An urban heat island describes a temperature contrast between a built area and a surrounding reference. Surface temperature and near-surface air temperature can produce different contrasts. Timing, land cover and site selection influence the estimate.

**Which temperatures and places define the urban heat contrast?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `urban-sampling-site` | Which urban surfaces or air locations are represented? | built setting and exposure |
| `rural-reference-site` | What supplies the nonurban baseline? | comparison environment and selection rule |
| `surface-heat-contrast` | How different are the observed surfaces? | paired surface temperatures |
| `canopy-air-contrast` | How does the air compare within the occupied layer? | air temperatures at comparable heights |
| `diurnal-heat-pattern` | When is the contrast largest or reversed? | time of day and persistence |

## Root factorization

```text
urban-heat-island
  := built setting and exposure
   x comparison environment and selection rule
   x paired surface temperatures
   x air temperatures at comparable heights
   x time of day and persistence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A hot roof and hot air at street level | temperatures in the same neighborhood | Identify the measured medium and sampling height before transferring the temperature between them. |

## Dependencies and stopping boundary

Temperature defines the measured quantity. The urban contrast also depends on the pair of places, observation times and whether the target is air or surface. An exposure assessment requires additional information.

## Selection procedure

**Worked example** · A roof surface reads 42 degrees Celsius and a nearby field surface 35 at the same time. Both air sensors read 30.

Report a seven-degree surface contrast and zero air contrast at those sensors. State the time and height.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| City heat map | Name the reference location and the medium behind the difference. |

## Failure signs

One hot roof pixel becomes an estimate of the air temperature for an entire block.

## Cross-references

- [Geographic Place, Environment, Weather, Climate, Earth System, and Environmental Change](geographic-place-environment-weather-climate-earth-system-environmental-change.md)
- [Thermal Quantity](thermal-quantity.md)
- [Station history and climate record homogenization](station-homogeneity.md)

## Sources and provenance

- [Measuring Heat Islands](https://www.epa.gov/heatislands/measuring-heat-islands) · www.epa.gov
- [What Are Heat Islands?](https://www.epa.gov/heatislands/what-are-heat-islands?_bhlid=59478a1554e4114180ea6884c138a5f8b52f7f24) · www.epa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
