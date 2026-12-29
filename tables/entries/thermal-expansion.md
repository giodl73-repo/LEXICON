# Free thermal expansion and restraint

Status: candidate anchor entry

## Orientation

For a small temperature range, free linear expansion is often approximated by original length times the expansion coefficient times the temperature change. Restraint can limit movement and generate stress. An observed displacement also depends on what the endpoints can do.

**Which change in length would occur if the material could expand freely?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `reference-length` | Which length is being compared? | length at the chosen starting temperature |
| `temperature-increment` | How much warmer or cooler did the material become? | change in material temperature |
| `linear-expansion-coefficient` | Which coefficient applies across this range? | relative length change per temperature change |
| `free-thermal-movement` | How much length change would be expected if free? | change possible without external restraint |
| `thermal-restraint` | What prevented or redirected movement? | constraint on the permitted displacement |

## Root factorization

```text
thermal-expansion
  := length at the chosen starting temperature
   x change in material temperature
   x relative length change per temperature change
   x change possible without external restraint
   x constraint on the permitted displacement
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Small expansion and restricted movement | little change between end marks | Check endpoint freedom and material temperature before estimating a coefficient. |

## Dependencies and stopping boundary

Temperature describes the thermal state. Expansion relates a dimensional change to a temperature change under a boundary condition. A constrained length can conceal a thermal response.

## Selection procedure

**Worked example** · Two identical strips warm through the same range. One is free at an end and the other is held between rigid supports.

Use the first record for a free expansion comparison. The second calls for an account of restraint.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Length record | Specify initial temperature, gauge length and freedom of movement. |

## Failure signs

No visible end movement is taken to mean that a constrained strip has zero expansion coefficient.

## Cross-references

- [Thermal Quantity](thermal-quantity.md)
- [Geometric Measure](geometric-measure.md)
- [Elastic modulus and specimen stiffness](elastic-modulus.md)

## Sources and provenance

- [Thermal Expansion - University Physics Volume 2 — OpenStax](https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion) · openstax.org
- [Ch. 13 Section Summary - College Physics 2e — OpenStax](https://openstax.org/books/college-physics-2e/pages/13-section-summary) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
