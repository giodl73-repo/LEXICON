# Contact coverage and effective service coverage

Status: candidate anchor entry

## Orientation

Contact coverage relates recipients to a population in need. An effective coverage estimate adds an account of quality or expected benefit under an explicit definition. Enrollment, any contact and a qualifying service may yield different numerators.

**What portion of the population needing a service received it at the specified standard?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `population-in-need` | Who needs the specified service in this period? | people meeting the need definition |
| `contact-numerator` | How many people in need made contact? | distinct people with any qualifying contact |
| `service-completion` | Who received the whole defined service? | required elements received |
| `quality-adjusted-coverage` | Which contacts contribute under the quality rule? | contact adjusted for a defined quality or benefit criterion |
| `uncovered-need` | How much need remains outside the defined measure? | portion without qualifying coverage |

## Root factorization

```text
service-coverage
  := people meeting the need definition
   x distinct people with any qualifying contact
   x required elements received
   x contact adjusted for a defined quality or benefit criterion
   x portion without qualifying coverage
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Making contact and receiving a qualifying service | a recorded encounter | Check the elements delivered and the quality definition against a common need denominator. |

## Dependencies and stopping boundary

Program take-up follows eligible people into receipt. Service coverage may include people outside enrollment and qualify the service received against a stated standard.

## Selection procedure

**Worked example** · A district identifies 200 residents in need. Of 150 contacted, 120 receive all elements in the local quality definition.

Report 75 percent contact coverage and 60 percent coverage under that definition. Avoid inferring individual benefit from the process count.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Coverage headline | Name the need denominator and show the reduction at each stage. |

## Failure signs

The percentage of enrolled people contacted is labeled coverage of everyone in need.

## Cross-references

- [Program eligibility and take-up](program-take-up.md)
- [Accessibility and effective access](effective-access.md)
- [Absolute and relative gaps in service coverage](service-coverage-gap.md)

## Sources and provenance

- [WHO, analysis and use of health facility data](https://www.who.int/docs/default-source/documents/ddi/facilityanalysisguidance-integratedhealthsservices.pdf#page=69) · www.who.int
- [WHO, primary health care measurement framework](https://iris.who.int/bitstream/handle/10665/352205/9789240044210-eng.pdf#page=35) · iris.who.int
- [UHC Service Coverage Index (SDG 3.8.1)](https://www.who.int/data/gho/data/indicators/indicator-details/GHO/uhc-index-of-service-coverage) · www.who.int

The example is synthetic. The choice of distinctions and their application are editorial.
