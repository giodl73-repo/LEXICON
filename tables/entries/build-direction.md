# Build direction and properties across printed layers

Status: candidate anchor entry

## Orientation

Layer-based production can create direction-dependent microstructure or defects. Identify the build axis in the part and the axis of the mechanical test. Compare specimens made under matched conditions with the loading direction changed. A difference can depend on material and process. Its size and sign require evidence.

**Can I use a strength measured along the layers for a load across them?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `build-axis` | Which direction does layer accumulation follow? | manufacturing reference axis |
| `coupon-orientation` | How is the test coupon oriented in the build? | specimen direction |
| `loading-axis` | In what direction was load applied relative to those layers? | test orientation |
| `build-history` | Which process and subsequent treatments are shared? | manufacturing comparison |
| `directional-property` | Which reported value is tied to which axis? | orientation-specific result |

## Root factorization

```text
build-direction
  := manufacturing reference axis
   x specimen direction
   x test orientation
   x manufacturing comparison
   x orientation-specific result
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Direction in a drawing and build direction | an axis labels the part | Trace how the model was actually placed in the machine and how the test piece was cut or loaded. |

## Dependencies and stopping boundary

Yield strength names a response under a criterion. The build record tells us which specimen that response can describe.

## Selection procedure

**Worked example** · A report gives tensile results from coupons printed flat. The comparison concerns a bracket loaded normal to its layers.

Recover the test axis relative to the layer planes. Obtain matching through-layer evidence or an established equivalence before transferring the number.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Material data sheet | Put a measured property back on the axis and manufacturing history that produced it. |

## Failure signs

A database drops coupon orientation and averages all directions into one universal strength.

## Cross-references

- [Elastic modulus and specimen stiffness](elastic-modulus.md)
- [Yield strength and ultimate tensile strength](yield-and-ultimate-strength.md)
- [Material, Object, Artifact, Tool, and Manufacturing Process](material-object-artifact-tool-manufacturing-process.md)
- [The heat-affected zone beside a weld](heat-affected-zone.md)

## Sources and provenance

- [NIST, mechanical properties of additively manufactured steel](https://nvlpubs.nist.gov/nistpubs/jres/119/jres.119.015.pdf) · nvlpubs.nist.gov
- [Manufacturing.gov, additive manufacturing](https://www.manufacturing.gov/topic/additive-manufacturing) · www.manufacturing.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
