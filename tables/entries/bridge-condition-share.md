# Bridge condition by count and deck area

Status: candidate anchor entry

## Orientation

A bridge inventory can classify each structure using a rule over component ratings. A network summary can weight the results equally by structure or by deck area. A large bridge can dominate the area statistic while counting as one structure.

**Did the fraction of bridges in a condition class change, or the fraction of deck area?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `bridge-inventory-scope` | Which structures enter the network total? | eligible structures and reporting date |
| `component-condition-rating` | Which ratings are available for this structure? | observed category for each applicable part |
| `bridge-condition-rule` | How do the parts determine the overall category? | method for assigning a class from components |
| `structure-count-share` | How many structures have that classification? | fraction of eligible bridges in a class |
| `deck-area-share` | How much deck area belongs to those structures? | fraction of eligible deck area in a class |

## Root factorization

```text
bridge-condition-share
  := eligible structures and reporting date
   x observed category for each applicable part
   x method for assigning a class from components
   x fraction of eligible bridges in a class
   x fraction of eligible deck area in a class
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| One bridge in ten and half the area | one bridge assigned to a condition class | Compare its deck area with the inventory total before choosing a network summary. |

## Dependencies and stopping boundary

Asset condition describes a particular structure. Aggregating a network also requires an eligible inventory, classification rule and weighting basis. Neither share alone identifies a treatment priority.

## Selection procedure

**Worked example** · One bridge accounts for 900 square meters while nine others cover 100 each. Only the large bridge falls in the selected class.

The class covers ten percent of structures and half the deck area. State which share changed in a trend.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Bridge scorecard | Publish structure counts and deck areas under the same classification. |

## Failure signs

A decline in the share of deck area is reported as fewer bridges in the category.

## Cross-references

- [Infrastructure service and asset condition](infrastructure-service.md)
- [Stratification and aggregation](stratification-aggregation.md)
- [Asset life cycles and preservation alternatives](asset-life-cycle-plan.md)

## Sources and provenance

- [FHWA, transportation performance measures and bridge condition](https://www.fhwa.dot.gov/tpm/faq.cfm) · www.fhwa.dot.gov
- [FHWA, specifications for the National Bridge Inventory](https://www.fhwa.dot.gov/bridge/snbi/snbi_march_2022_publication.pdf#page=260) · www.fhwa.dot.gov
- [FHWA, bridge condition by deck area](https://www.fhwa.dot.gov/tpm/workshop/az/bridge.pdf#page=157) · www.fhwa.dot.gov

The example is synthetic. The choice of distinctions and their application are editorial.
