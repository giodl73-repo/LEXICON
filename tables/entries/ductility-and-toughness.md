# Ductility, tensile toughness and fracture resistance

Status: candidate anchor entry

## Orientation

Ductility describes the capacity for plastic deformation before fracture. Tensile toughness can be represented by the area under a stress-strain curve to fracture. Resistance to growth of a crack is a different property with its own test conditions.

**Does a large elongation imply high energy absorption before fracture?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `ductile-elongation` | How far did the specimen extend before breaking? | permanent extension relative to the starting gauge |
| `area-reduction` | How much local narrowing occurred? | cross-sectional decrease near fracture |
| `tensile-toughness` | How much area lies under the full stress-strain curve? | energy absorbed per starting volume through fracture |
| `crack-resistance` | Which evidence concerns extension of a preexisting crack? | response of a body containing a crack |
| `fracture-test-condition` | Under what conditions was fracture compared? | geometry, temperature and rate of loading |

## Root factorization

```text
ductility-and-toughness
  := permanent extension relative to the starting gauge
   x cross-sectional decrease near fracture
   x energy absorbed per starting volume through fracture
   x response of a body containing a crack
   x geometry, temperature and rate of loading
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| High ductility and high tensile toughness | appreciable extension before rupture | Compare stress over the entire strain range. A long low-stress curve can enclose less area than a shorter high-stress one. |

## Dependencies and stopping boundary

Work describes energy transferred by a force. Material toughness relates absorption to a volume or fracture test, whose normalization and geometry matter.

## Selection procedure

**Worked example** · Two curves end at the same strain. Over most of the range one reaches twice the stress of the other.

Compare integrated areas for tensile toughness. Equal final strain alone gives no tie in energy absorption.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Fracture comparison | Identify elongation, curve area and any crack-based measure separately. |

## Failure signs

A large percentage elongation is copied into a fracture toughness comparison.

## Cross-references

- [Material, Object, Artifact, Tool, and Manufacturing Process](material-object-artifact-tool-manufacturing-process.md)
- [Work, Energy, and Power](work-energy-power.md)
- [Yield strength and ultimate tensile strength](yield-and-ultimate-strength.md)

## Sources and provenance

- [University of Cambridge DoITPoMS, fracture and toughness](https://www.doitpoms.ac.uk/tlplib/mechanical_properties/fracture.php) · www.doitpoms.ac.uk
- [Engineering LibreTexts, mechanical properties](https://eng.libretexts.org/Bookshelves/Materials_Science/Polymer_Chemistry_%28Whisnant%29/04%3A_Mechanical_Properties) · eng.libretexts.org
- [Engineering LibreTexts, necking and failure in tensile testing](https://eng.libretexts.org/Bookshelves/Materials_Science/TLP_Library_II/5%3A_Mechanical_Testing_of_Metals/5.6%3A_Tensile_Testing_-_Necking_and_Failure) · eng.libretexts.org

The example is synthetic. The choice of distinctions and their application are editorial.
