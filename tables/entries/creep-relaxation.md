# Creep and stress relaxation

Status: candidate anchor entry

## Orientation

In a creep comparison, deformation is tracked under sustained stress. In stress relaxation, stress changes while strain is held fixed. The distinction depends on the loading control and on temperature history.

**Which mechanical quantity was held fixed as the material changed over time?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `sustained-stress` | What loading variable remained constant? | applied stress maintained over the interval |
| `creep-strain` | How much additional strain appeared during the hold? | time-dependent deformation under sustained stress |
| `creep-rate` | Did the strain accumulate at a steady rate? | change of strain per unit time |
| `fixed-strain-condition` | Which displacement constraint governed the observation? | imposed deformation held constant |
| `stress-relaxation` | How did the required stress change with time? | decrease in stress under maintained strain |

## Root factorization

```text
creep-relaxation
  := applied stress maintained over the interval
   x time-dependent deformation under sustained stress
   x change of strain per unit time
   x imposed deformation held constant
   x decrease in stress under maintained strain
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Creep and relaxation | a material response continuing after an initial change | Find the controlled variable. Rising strain under constant stress answers a different question from falling stress under constant strain. |

## Dependencies and stopping boundary

A duration gives elapsed time. Time-dependent deformation also requires the controlled variable, measured response and environmental history.

## Selection procedure

**Worked example** · In one record a strip extends gradually under maintained stress. In another the force falls while the strip remains at a fixed extension and cross section.

Read the first as a creep observation and the second as relaxation under the stated simplifications.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Time-series plot | Mark the held variable, response variable and temperature trace. |

## Failure signs

The direction of a curve alone is used to label a test without its axes or control condition.

## Cross-references

- [Matter and Load Measure](matter-load-measure.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Elastic modulus and specimen stiffness](elastic-modulus.md)

## Sources and provenance

- [University of Cambridge DoITPoMS, creep deformation of metals](https://www.doitpoms.ac.uk/tlplib/creep/printall.php) · www.doitpoms.ac.uk
- [Engineering LibreTexts, linear viscoelasticity](https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_of_Materials_%28Roylance%29/05%3A_General_Stress_Analysis/5.04%3A_Linear_Viscoelasticity) · eng.libretexts.org

The example is synthetic. The choice of distinctions and their application are editorial.
