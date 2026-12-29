# Settlement hierarchy and centrality

Status: candidate anchor entry

## Orientation

Settlement size measures a stock such as residents. Centrality concerns a place's role in serving or connecting other places. The ranking can change with the function, network and time period selected.

**Which functions establish a place's rank?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `settlement-size` | How many people live in the defined settlement? | population measure and boundary |
| `service-centrality` | Who travels here for a particular function? | services supplied beyond local demand |
| `settlement-hierarchy` | What criterion orders the places in this system? | ranking rule and comparison system |
| `service-threshold` | What demand would sustain the specified service? | minimum supporting demand under a model |
| `service-range` | How far do users travel for this function? | distance or cost people will accept |

## Root factorization

```text
settlement-centrality
  := population measure and boundary
   x services supplied beyond local demand
   x ranking rule and comparison system
   x minimum supporting demand under a model
   x distance or cost people will accept
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Largest settlement and main service center | high rank in a region | Compare the populations served and the origins of visits for the specified function. |

## Dependencies and stopping boundary

Networks and capacity describe connections and resources. This entry asks how a particular system of settlement functions supports a ranking under stated assumptions.

## Selection procedure

**Worked example** · A small town contains the district's only examination center. Its larger neighbor draws more shoppers. Which town is central changes with the activity.

Match journeys to purpose and origin. Report the ranking for each service and avoid inferring the whole hierarchy from one facility.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Population ranking | Compare centrality for each function with size and service thresholds. |

## Failure signs

The most populous settlement is treated as the main destination for every service.

## Cross-references

- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)

## Sources and provenance

- [Urban & Suburban Spaces](https://pressbooks.pub/humangeog/chapter/urban-suburban-rural-spaces/) · pressbooks.pub
- [7.1 Defining Cities and Urban Centers](https://pressbooks.pub/humangeography/chapter/7-1/) · pressbooks.pub

The example is synthetic. The comparison is an editorial application of the cited material.
