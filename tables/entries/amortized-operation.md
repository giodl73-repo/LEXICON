# Amortized cost over a sequence

Status: candidate anchor entry

## Orientation

Amortized analysis bounds total cost over a sequence, then spreads it across operations. With a dynamic array that doubles when full, occasional copies can be expensive. Starting empty, the copied lengths form a geometric sum bounded by a constant times the number of appends. No distribution of likely inputs is needed.

**Can a constant-cost append ever take a long time?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `sequence-start` | What state does the sequence start in? | initial capacity and contents |
| `amortization-horizon` | Which operations share the bill? | charged sequence |
| `resize-charge` | Where is the cost of moving old elements counted? | occasional rebuilding work |
| `amortized-share` | What bound per operation follows from the total? | aggregate cost divided by sequence length |
| `single-operation-peak` | Which call can still pause for a resize? | largest individual charge |

## Root factorization

```text
amortized-operation
  := initial capacity and contents
   x charged sequence
   x occasional rebuilding work
   x aggregate cost divided by sequence length
   x largest individual charge
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Amortized and expected cost | one number per operation | Ask whether the argument uses a bound on every sequence or weights possible runs by probability. |

## Dependencies and stopping boundary

A bound from empty includes earlier cheap calls. It cannot be used unchanged for a single operation on an inherited full array.

## Selection procedure

**Worked example** · A list starts with space for one item. Nine appends require nine new writes and copies of 1, 2, 4 and 8 items.

Count 24 item writes overall. The ninth append alone accounts for nine. The low per-call share permits that spike.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Timing average | Expose which previous calls paid for a resize. |

## Failure signs

A user interface promises a fixed response time for every append on the strength of an amortized bound.

## Cross-references

- [Time aggregation and observation frequency](temporal-aggregation.md)
- [Comparative Quantity](comparative-quantity.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Memory locality and the cost of a traversal](memory-locality.md)

## Sources and provenance

- [Cornell, amortized analysis](https://www.cs.cornell.edu/courses/cs3110/2009sp/recitations/rec21.html) · www.cs.cornell.edu
- [Cornell, dynamic tables](https://www.cs.cornell.edu/courses/cs3110/2013sp/supplemental/recitations/rec21.html) · www.cs.cornell.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
