# Envelope leakage and planned ventilation

Status: candidate anchor entry

## Orientation

An airtightness test measures leakage under a prescribed pressure difference. Infiltration during use depends on weather and operating conditions. Deliberate ventilation supplies or removes air through planned paths. Similar units can conceal different measurement conditions.

**Does an envelope test tell us the air exchange during ordinary use?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `envelope-leakage` | Where can air pass through gaps? | unintended air paths across the boundary |
| `test-pressure` | Under what imposed difference was flow measured? | pressure difference used to characterize leakage |
| `natural-infiltration` | Which ordinary conditions drove air through the envelope? | uncontrolled exchange during use |
| `planned-ventilation` | Which system or opening provides the intended exchange? | intentional outdoor-air supply or exhaust |
| `air-change-basis` | Which volume and operating state define the rate? | flow per enclosed volume per time |

## Root factorization

```text
air-leakage-ventilation
  := unintended air paths across the boundary
   x pressure difference used to characterize leakage
   x uncontrolled exchange during use
   x intentional outdoor-air supply or exhaust
   x flow per enclosed volume per time
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Air changes during a pressure test and air changes during use | a rate per hour | Compare the driving pressure and operating state before transferring the result. |

## Dependencies and stopping boundary

A system boundary identifies what lies inside. A leakage assessment also identifies which air paths and driving pressures produced the measured flow.

## Selection procedure

**Worked example** · A report gives four air changes per hour under an imposed pressure. A room log gives a lower rate during normal occupancy.

Use the first figure to describe the test and the second to describe the observed interval. Check the shared volume before comparison.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Building test certificate | Keep test conditions and normal-operation measurements in separate fields. |

## Failure signs

The pressure-test value is printed as the outdoor-air supply rate for an occupied room.

## Cross-references

- [Infrastructure service and asset condition](infrastructure-service.md)
- [System Composition, Architecture, Capability, Interface, and Dependency](system-composition-dependency.md)
- [Conductive heat rate and heat flux](conductive-heat-flux.md)

## Sources and provenance

- [US Department of Energy, air sealing in multifamily buildings](https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/challenges_achieving_iecc_air_seal.pdf#page=12) · www1.eere.energy.gov
- [US Department of Energy, evaluating ventilation systems in existing homes](https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/evaluating_ventilation_existinghomes.pdf#page=19) · www1.eere.energy.gov

The example is synthetic. The choice of distinctions and their application are editorial.
