# Harvest loss before and after a machine pass

Status: candidate anchor entry

## Orientation

Measure grain already on the ground ahead of the operation and compare with grain left afterward in comparable sampled areas. Subtract the pre-existing loss before attributing the increase to the pass. Distinguishing header from separation loss needs further observations. Match crop condition and conversion factors.

**How much grain on the ground was lost during harvest?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `preharvest-ground-loss` | How much was already on the ground? | before-pass baseline |
| `afterpass-residue` | What remains after the operation? | total field loss at observation |
| `harvest-sample-area` | What field area underlies each count? | common area convention |
| `incremental-pass-loss` | What increase remains after subtracting the baseline? | net loss associated with the pass |
| `component-loss` | What observations distinguish stages within the machine? | source-specific allocation |

## Root factorization

```text
harvest-pass-loss
  := before-pass baseline
   x total field loss at observation
   x common area convention
   x net loss associated with the pass
   x source-specific allocation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Total field loss and pass loss | grain remains uncollected | Recover the earlier ground count. A machine cannot newly lose grain that was already lying there. |

## Dependencies and stopping boundary

A postharvest ledger starts with harvested output. This comparison asks what failed to enter it. Wind or wildlife between observations can confound the attribution.

## Selection procedure

**Worked example** · Comparable plots show three loose kernels per square meter before the pass and eleven afterward.

The difference is eight kernels per square meter. More evidence is needed to assign those eight to a particular component.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Harvest tally | Recover the missing baseline before charging the operator with all field loss. |

## Failure signs

The after-pass count is converted directly to machine loss despite a large preharvest spill.

## Cross-references

- [Marketable yield and harvested area](marketable-yield.md)
- [Physical loss and usable output after harvest](postharvest-loss.md)
- [Grain moisture and dry matter balance](grain-moisture-basis.md)
- [Seeding rate and the stand that emerges](crop-stand-density.md)

## Sources and provenance

- [Iowa State Extension, measuring crop harvest losses](https://crops.extension.iastate.edu/cropnews/2019/09/verifying-combine-adjustments-during-crop-harvest) · crops.extension.iastate.edu
- [Iowa State Extension, combine performance and field losses](https://crops.extension.iastate.edu/post/five-steps-reduce-loss-improve-combine-performance-and-prepare-next-year) · crops.extension.iastate.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
