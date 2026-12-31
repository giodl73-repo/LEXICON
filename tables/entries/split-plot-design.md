# Split-plot design and assignment strata

Status: candidate anchor entry

## Orientation

A split-plot design assigns one factor to larger units and another to subdivisions within them. The two stages create different sources of variation for comparisons. A large number of subplots may coexist with very few whole plots.

**Which variation can test a whole-plot factor?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `whole-plot-assignment` | What was assigned before subdivision? | larger unit and restricted factor |
| `subplot-assignment` | What could vary inside a larger unit? | smaller unit and local factor |
| `randomization-stratum` | Which assignments varied at the same stage? | set of units randomized together |
| `whole-plot-error` | Which variation bears on a whole-plot contrast? | variation among comparable larger units |
| `cross-stratum-interaction` | Does the local contrast depend on the larger treatment? | response to one factor across levels of another |

## Root factorization

```text
split-plot-design
  := larger unit and restricted factor
   x smaller unit and local factor
   x set of units randomized together
   x variation among comparable larger units
   x response to one factor across levels of another
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Blocking and split-plot randomization | observations arranged in groups | Check whether an experimental factor was assigned to an entire group before another allocation inside it. |

## Dependencies and stopping boundary

Random allocation explains how assignments are generated. A split-plot design identifies two assignment levels and ties the contrast to the appropriate variation. The full analysis depends on the actual layout.

## Selection procedure

**Worked example** · A mill selects drying temperature by oven run and finish by panel inside each run.

Compare temperatures across runs and finishes within runs. Preserve both levels for the interaction.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Layout diagram | Match each factor to its own randomization stage. |

## Failure signs

The precision of the temperature effect is calculated as though each panel had its own oven.

## Cross-references

- [Experimental manipulation and observational comparison](experimental-comparison.md)
- [Random assignment and allocation concealment](random-allocation.md)
- [Blocking and comparisons within blocks](blocked-experiment.md)

## Sources and provenance

- [Nested and Split Plot Designs – STAT 503 — Design of Experiments](https://online.stat.psu.edu/stat503/Lesson14) · online.stat.psu.edu
- [Blocking – STAT 503 — Design of Experiments](https://online.stat.psu.edu/stat503/Lesson04) · online.stat.psu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
