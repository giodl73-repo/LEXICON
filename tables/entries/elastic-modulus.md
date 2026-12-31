# Elastic modulus and specimen stiffness

Status: candidate anchor entry

## Orientation

Young's modulus relates axial stress to strain in the linear elastic range. The stiffness of a specimen relates load to displacement and also depends on its shape and dimensions. Doubling the area of an otherwise identical uniform bar can change its stiffness without changing the material.

**Does a smaller extension establish a larger elastic modulus?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `axial-strain` | What extension occurred per original length? | relative change of the gauge length |
| `elastic-response` | How much deformation is recovered? | recoverable change on unloading |
| `linear-elastic-slope` | Which part of the curve supports a constant slope? | change in stress per change in strain |
| `young-modulus` | What is the elastic modulus under the stated conditions? | material relation between axial stress and strain |
| `specimen-stiffness` | How strongly does this particular specimen resist displacement? | change in load per change in displacement |

## Root factorization

```text
elastic-modulus
  := relative change of the gauge length
   x recoverable change on unloading
   x change in stress per change in strain
   x material relation between axial stress and strain
   x change in load per change in displacement
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A stiffer bar and a higher modulus | less extension for a given force | Compare stress and relative extension with geometry accounted for in the elastic range. |

## Dependencies and stopping boundary

Stress expresses force per area. Elastic modulus links stress with relative deformation. A structural stiffness also depends on dimensions and support conditions.

## Selection procedure

**Worked example** · Two uniform bars of equal length and material carry the same small axial force. One has twice the cross-sectional area.

Under linear elastic assumptions the wider bar extends half as much. The material modulus is unchanged.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Load-extension graph | Show dimensions and identify the elastic segment before comparing material slopes. |

## Failure signs

The steepest load-extension slope is assigned to the material with the highest modulus without checking geometry.

## Cross-references

- [Matter and Load Measure](matter-load-measure.md)
- [Material, Object, Artifact, Tool, and Manufacturing Process](material-object-artifact-tool-manufacturing-process.md)
- [Yield strength and ultimate tensile strength](yield-and-ultimate-strength.md)

## Sources and provenance

- [OpenStax, stress, strain and elastic modulus](https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus) · openstax.org
- [OpenStax, static equilibrium and elasticity summary](https://openstax.org/books/university-physics-volume-1/pages/12-summary) · openstax.org
- [University of Cambridge DoITPoMS, mechanical testing of metals](https://www.doitpoms.ac.uk/tlplib/mechanical_testing_metals/printall.php) · www.doitpoms.ac.uk

The example is synthetic. The choice of distinctions and their application are editorial.
