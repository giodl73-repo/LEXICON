# Friction, sliding distance and wear

Status: candidate anchor entry

## Orientation

Friction is resistance to relative motion at an interface. Wear concerns material loss or surface change during contact. Both depend on the interacting materials and operating conditions. One cannot be read directly from the other.

**Does lower resistance to sliding imply less material loss?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `sliding-friction` | How much force resists the motion? | tangential force opposing sliding |
| `friction-coefficient` | What ratio was observed for this contact pair? | tangential force relative to normal load |
| `sliding-exposure` | What motion and contact history did each surface experience? | distance, load and conditions of contact |
| `wear-volume` | How much material left the measured surface? | material removed over the observed interval |
| `specific-wear-rate` | What loss corresponds to the chosen exposure unit? | wear volume normalized by load and distance under a convention |

## Root factorization

```text
friction-and-wear
  := tangential force opposing sliding
   x tangential force relative to normal load
   x distance, load and conditions of contact
   x material removed over the observed interval
   x wear volume normalized by load and distance under a convention
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Easy sliding and low wear | favorable behavior at an interface | Measure resistance and material change independently at comparable load and distance. |

## Dependencies and stopping boundary

A physical interaction describes forces between bodies. A wear assessment also tracks a lasting change in the surfaces and normalizes it to an exposure.

## Selection procedure

**Worked example** · Two specimens slide with similar force under the same normal load. Their recorded volume losses are one and four cubic millimeters over equal distance.

Their friction ratios may be similar while their wear volumes differ fourfold under these conditions.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Contact-test card | Report the counterface, normal load, sliding distance and material change. |

## Failure signs

A lower friction coefficient is offered as the only evidence for a longer wear life.

## Cross-references

- [Material, Object, Artifact, Tool, and Manufacturing Process](material-object-artifact-tool-manufacturing-process.md)
- [Force](force.md)
- [Ductility, tensile toughness and fracture resistance](ductility-and-toughness.md)

## Sources and provenance

- [NIST, data evaluation for materials properties and performance](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-11.pdf#page=101) · nvlpubs.nist.gov
- [Friction and wear of graphite fiber composites](https://nvlpubs.nist.gov/nistpubs/jres/76C/jresv76Cn1-2p41_A1b.pdf#page=3) · nvlpubs.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
