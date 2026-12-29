# Plant phenophase and onset

Status: candidate anchor entry

## Orientation

A phenophase is an observable phase such as breaking leaf buds or open flowers. Its presence at a visit establishes status then. The span from the last recorded absence to the first presence constrains onset.

**When did the plant enter the stage being compared?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `phenophase-definition` | What counts as an open flower here? | visible criterion and plant part |
| `phase-status` | Was the specified phase visible? | presence, absence or uncertainty on a visit |
| `phase-intensity` | How much of the plant showed the phase? | amount or share in the phase |
| `onset-bracket` | Between which visits did the phase begin? | last confirmed absence and first presence |
| `seasonal-recurrence` | Could this be a later flush? | separate episodes during the season |

## Root factorization

```text
plant-phenophase
  := visible criterion and plant part
   x presence, absence or uncertainty on a visit
   x amount or share in the phase
   x last confirmed absence and first presence
   x separate episodes during the season
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| First sighting and onset | an early positive observation | Look for an earlier confirmed absence and check for repeated episodes. |

## Dependencies and stopping boundary

Development describes change across a life. A phenophase gives observers a repeatable criterion for a particular part of that change. A calendar date alone supplies no stage evidence.

## Selection procedure

**Worked example** · A tagged plum has closed buds on Monday and open flowers on Friday. No visit occurred in between.

Record onset after Monday and by Friday. Preserve Friday as the first observed presence.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Bloom calendar | Include the observation interval and threshold for bloom. |

## Failure signs

Days without visits are coded as days without flowers.

## Cross-references

- [Organism, Cell, Gene, Development, Metabolism, and Disease Mechanism](organism-cell-gene-development-metabolism-disease-mechanism.md)
- [Climate baseline and anomaly](climate-anomaly.md)
- [Growing degree days and crop development](thermal-time.md)

## Sources and provenance

- [National Park Service, California phenology observation protocol](https://irma.nps.gov/DataStore/FileSource/Get/2207196?filename=CPP_Protocol_02042014_nrss.pdf#page=25) · irma.nps.gov
- [National Park Service, Northeast Temperate Network phenology monitoring](https://irma.nps.gov/DataStore/FileSource/Get/2197242?filename=NETN_Phenology_Protocol_final.pdf#page=23) · irma.nps.gov
- [Nature's Notebook Documentation — USA National Phenology Network](https://www.usanpn.org/node/223) · www.usanpn.org

The example is synthetic. The choice of distinctions and their application are editorial.
