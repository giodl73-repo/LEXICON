# First-pass yield and a good result after repair

Status: candidate anchor entry

## Orientation

First-pass yield counts units meeting a stage’s requirements on their first passage without repair or repeat processing, divided by the units entering that stage. Final yield can include recovered pieces. For a route with several stages, trace the units that pass all required steps without rework and state the treatment of branches.

**How can every unit ship while the production process still needs work?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `stage-intake` | Which units enter this operation for the first time? | first-entry denominator |
| `clean-pass` | Which units meet the requirement on their first attempt? | first-pass numerator |
| `rework-return` | Which units were repaired or processed again? | repeat flow |
| `final-acceptance` | What is saleable after all allowed recovery? | eventual output |
| `route-throughput` | Which units survive the whole route without correction? | end-to-end unassisted passage |

## Root factorization

```text
first-pass-yield
  := first-entry denominator
   x first-pass numerator
   x repeat flow
   x eventual output
   x end-to-end unassisted passage
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| First-pass and final yield | the same items can appear in both counts | Inspect whether a later success erases a failed attempt from the reported measure. |

## Dependencies and stopping boundary

This unit measure does not count every defect separately. Several defects can occur on one rejected piece.

## Selection procedure

**Worked example** · One hundred cases enter packing. Ninety pass immediately. Ten return for new labels and all pass the second time.

First-pass yield is 90 percent. Final yield is 100 percent. Both can be accurate while the rework still consumes time.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Shipment tally | Make the hidden repeat work visible beside the number shipped. |

## Failure signs

A dashboard treats each return visit as another newly produced unit.

## Cross-references

- [Process conformance and observed event sequences](process-conformance.md)
- [Fault, Defect, Error, Failure, Incident, and Outage](fault-defect-error-failure-incident-outage.md)
- [Marketable yield and harvested area](marketable-yield.md)
- [Process capability and centering between limits](process-capability.md)

## Sources and provenance

- [Karlsruhe Institute of Technology, first pass yield](https://publikationen.bibliothek.kit.edu/1000140407/135162473) · publikationen.bibliothek.kit.edu
- [Lean Production, first-pass quality](https://www.leanproduction.com/faq/) · www.leanproduction.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
