# Yield strength and ultimate tensile strength

Status: candidate anchor entry

## Orientation

A tensile curve can supply a yield value under a defined onset or offset convention. Ultimate tensile strength is the maximum engineering stress using original cross-sectional area. A specimen may continue carrying greater force after yielding.

**Which stress marks permanent deformation and which marks maximum engineering load per area?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `permanent-strain` | How much extension remains when the load is removed? | deformation remaining after unloading |
| `yield-criterion` | Which rule locates the yield point? | observable yield event or stated offset |
| `yield-strength` | At what stress does that criterion apply? | stress at the defined yield criterion |
| `ultimate-tensile-strength` | What is the maximum engineering stress reached? | peak force divided by initial area |
| `fracture-stress-basis` | Which area and event define the reported breaking stress? | stress at rupture and selected area definition |

## Root factorization

```text
yield-and-ultimate-strength
  := deformation remaining after unloading
   x observable yield event or stated offset
   x stress at the defined yield criterion
   x peak force divided by initial area
   x stress at rupture and selected area definition
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| First yield and peak engineering stress | a prominent point on a tensile curve | Locate the yield rule and maximum separately using the stated stress convention. |

## Dependencies and stopping boundary

Stress is a quantity at a specified load and area. Strength measures attach that quantity to particular test events. A design allowance requires separate criteria.

## Selection procedure

**Worked example** · A curve reaches a defined offset at 210 megapascals, climbs to 320 and breaks after the engineering stress falls.

Report 210 for the specified offset yield and 320 for the ultimate value. Neither is a service allowance.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Material certificate | Quote the yield convention and peak engineering stress in distinct fields. |

## Failure signs

The maximum force is reported as the first onset of permanent strain.

## Cross-references

- [Matter and Load Measure](matter-load-measure.md)
- [Material, Object, Artifact, Tool, and Manufacturing Process](material-object-artifact-tool-manufacturing-process.md)
- [Ductility, tensile toughness and fracture resistance](ductility-and-toughness.md)

## Sources and provenance

- [University of Cambridge DoITPoMS, mechanical testing of metals](https://www.doitpoms.ac.uk/tlplib/mechanical_testing_metals/printall.php) · www.doitpoms.ac.uk
- [Engineering LibreTexts, necking and failure in tensile testing](https://eng.libretexts.org/Bookshelves/Materials_Science/TLP_Library_II/5%3A_Mechanical_Testing_of_Metals/5.6%3A_Tensile_Testing_-_Necking_and_Failure) · eng.libretexts.org

The example is synthetic. The choice of distinctions and their application are editorial.
