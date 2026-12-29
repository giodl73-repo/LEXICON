# Differential item functioning and group comparisons

Status: candidate anchor entry

## Orientation

Differential item functioning concerns response differences after matching on a measure of the relevant proficiency. Overall differences between groups may reflect different proficiency distributions. A statistical flag calls for examination of the item and the matching design.

**Do groups with comparable standing on the measured skill respond differently to this item?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `focal-and-reference-groups` | Who is included in each comparison? | populations being contrasted |
| `matching-measure` | How are examinees matched? | indicator of the proficiency being held comparable |
| `conditional-response-gap` | Does a gap persist at similar levels of proficiency? | difference within a matched comparison |
| `varying-item-effect` | Does its size or direction vary? | change of the gap across proficiency levels |
| `item-fairness-review` | What might explain the pattern in the item or its use? | substantive examination of a flagged item |

## Root factorization

```text
differential-item-functioning
  := populations being contrasted
   x indicator of the proficiency being held comparable
   x difference within a matched comparison
   x change of the gap across proficiency levels
   x substantive examination of a flagged item
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Group impact and item functioning | differences in response rates | Compare the aggregate gap with differences within matched proficiency levels. |

## Dependencies and stopping boundary

A score distribution describes a group. This entry conditions the comparison on a matching measure. The adequacy of that measure and any conclusion about fairness need separate evidence.

## Selection procedure

**Worked example** · Two groups differ in their overall success on a map item. Within each reported skill band their success rates are close.

Investigate how learners are distributed across bands before attributing the overall gap to the item.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Item review memorandum | Put the unadjusted rates beside the matched comparison and record the matching variable. |

## Failure signs

A raw group difference is published as proof that a question is unfair.

## Cross-references

- [Assurance, Assessment, Audit, Certification, and Accreditation](assurance-assessment-audit-certification.md)
- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)
- [Claim and Evidence](claim-evidence.md)
- [Item difficulty as an observed proportion](item-difficulty.md)

## Sources and provenance

- [NAEP Analysis and Scaling - Differential Item Functioning](https://nces.ed.gov/nationsreportcard/tdw/analysis/scaling_checks_dif.aspx) · nces.ed.gov
- [Leveling the Field on Math and Science Tests for Students with Learning Disabilities](https://www.ets.org/Media/Research/pdf/RD_Connections12.pdf#page=7) · www.ets.org
- [ETS, A Primer on Differential Item Functioning](https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/dif-primer.pdf#page=3) · praxis.ets.org

The example is synthetic. The choice of distinctions and their application are editorial.
