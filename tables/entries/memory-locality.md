# Memory locality and the cost of a traversal

Status: candidate anchor entry

## Orientation

A machine may fetch nearby values together. Spatial locality lets subsequent reads use the rest of a fetched block. Temporal locality lets a later read revisit a value that is still nearby in fast memory. Traversal order, layout and competing accesses decide how much reuse occurs.

**Why can two loops reading the same values take different amounts of time?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `storage-layout` | Which values are neighbors in memory? | physical order of elements |
| `access-stride` | How far apart are successive addresses? | address step |
| `fetch-block` | What crosses the memory boundary in one transaction? | transfer granularity |
| `reuse-distance` | What intervenes between visits to the same data? | competition before reuse |
| `traffic-count` | Which transfers contribute to the measured cost? | traffic across a specified boundary |

## Root factorization

```text
memory-locality
  := physical order of elements
   x address step
   x transfer granularity
   x competition before reuse
   x traffic across a specified boundary
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Logical visit and memory transfer | a request for data | Check whether several visits share a fetched block and whether that block survives to the next visit. |

## Dependencies and stopping boundary

A cache model can predict traffic under stated assumptions. Processor scheduling and prefetch can change elapsed time.

## Selection procedure

**Worked example** · Eight consecutive words occupy two aligned blocks. A one-block cache starts empty.

Read words one through eight for two fills. Alternate 1, 5, 2, 6, 3, 7, 4, 8 for eight fills. Both loops visit each word once.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Loop operation count | Explain different costs for the same arithmetic. |

## Failure signs

An estimate prices every array read as a separate trip to main memory.

## Cross-references

- [Software Module, Service, and Resource](software-module-service-resource.md)
- [Software Type, Value, and Function](software-type-value-function.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Amortized cost over a sequence](amortized-operation.md)

## Sources and provenance

- [Cornell, memory and locality](https://www.cs.cornell.edu/courses/cs3110/2008fa/lectures/lec24.html) · www.cs.cornell.edu
- [NVIDIA, coalescing memory accesses](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/writing-cuda-kernels.html) · docs.nvidia.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
