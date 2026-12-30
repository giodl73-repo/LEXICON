# Chilling injury above the freezing point

Status: candidate anchor entry

## Orientation

Some crops are sensitive to low temperatures even above their freezing point. Quality effects depend on the crop, maturity, temperature and exposure time. Discoloration, pitting or uneven ripening can appear after the produce returns to warmer conditions. Compare a matched lot under a suitable alternative storage history.

**Why can keeping produce colder sometimes harm its quality?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `commodity-stage` | Which crop and maturity are being compared? | susceptible product |
| `chilling-exposure` | How cold and for how long was the lot held? | time and temperature history |
| `return-inspection` | When after storage was quality assessed? | delayed symptom window |
| `injury-pattern` | Which visible or ripening change appeared? | observed quality defect |
| `matched-lot` | What happened in a comparable lot with a different temperature history? | comparison for attribution |

## Root factorization

```text
produce-chilling-injury
  := susceptible product
   x time and temperature history
   x delayed symptom window
   x observed quality defect
   x comparison for attribution
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Chilling and freezing injury | cold storage precedes a defect | Look for evidence of ice formation or a damaging period above freezing for a susceptible commodity. |

## Dependencies and stopping boundary

This distinction concerns quality. The appearance of a lot cannot settle its safety for consumption or identify all causes of a defect.

## Selection procedure

**Worked example** · A packer observes uneven color after two lots of mature green tomatoes ripen. One lot spent longer in a cool store above freezing.

Compare the treatment records, maturity and follow-up timing. Uneven color in the more exposed lot supports investigation of chilling without establishing it as the sole cause.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Storage chart | Bring the post-storage inspection into the evidence for delayed quality loss. |

## Failure signs

An immediate visual check at dispatch is treated as proof of normal later ripening.

## Cross-references

- [Physical loss and usable output after harvest](postharvest-loss.md)
- [Produce grades and lot acceptance](produce-lot-grade.md)
- [Plant phenophase and onset](plant-phenophase.md)
- [Battery charge and remaining capacity](battery-charge-health.md)

## Sources and provenance

- [Penn State Extension, produce storage](https://extension.psu.edu/keeping-produce-fresh-best-practices-for-producers) · extension.psu.edu
- [University of Minnesota Extension, growing and storing tomatoes](https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-tomatoes) · extension.umn.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
