# Acceptance sampling and the risk left in a passed lot

Status: candidate anchor entry

## Orientation

A single attribute plan identifies the lot, randomly samples a specified number of units and accepts if the count of nonconforming units does not exceed the acceptance number. Its operating characteristic describes acceptance probability at different lot qualities. Producer and consumer risks refer to rejection of specified good quality and acceptance of specified poor quality respectively.

**Does accepting a sampled shipment mean that every unit is good?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `inspection-lot` | Which production lot is being judged? | decision population |
| `sample-plan-size` | How many units must be selected and how? | inspection design |
| `acceptance-number` | How many nonconforming units does the plan permit in the sample? | decision cutoff |
| `operating-characteristic` | How often does this plan accept at different quality levels? | acceptance probability curve |
| `sampling-risks` | Which bad acceptance or good rejection is being controlled? | two design risk points |

## Root factorization

```text
acceptance-sampling
  := decision population
   x inspection design
   x decision cutoff
   x acceptance probability curve
   x two design risk points
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Lot acceptance and zero defects | a shipment may proceed | Check whether all units were inspected and which nonconforming counts the plan permits. |

## Dependencies and stopping boundary

Produce grading specifies defect classes and tolerances. Sampling design explains the uncertainty introduced when only a subset is examined.

## Selection procedure

**Worked example** · A hypothetical plan samples 50 units at random and accepts up to one nonconforming unit. One fails.

The lot passes the rule. An uninspected unit can still be defective. Review the plan’s operating characteristic before promising a risk bound.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Inspection stamp | Connect the decision to a sampling plan and the two kinds of residual risk. |

## Failure signs

A purchaser translates a passed sample into a warranty of perfection.

## Cross-references

- [Produce grades and lot acceptance](produce-lot-grade.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [First-pass yield and a good result after repair](first-pass-yield.md)

## Sources and provenance

- [NIST, choosing a single sampling plan](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc23.htm) · www.itl.nist.gov
- [NIST, acceptance sampling](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc21.htm) · www.itl.nist.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
