# Blocking and comparisons within blocks

Status: candidate anchor entry

## Orientation

A block groups units that share a potential source of variation. In a complete block design each block contains all treatments. A contrast that crosses blocks can pick up background variation the design intended to control.

**Can the treatment contrast be made within each planned block?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `blocking-variable` | What source of variation defines the blocks? | background factor chosen in advance |
| `block-membership` | Which units belong together? | units sharing a block level |
| `within-block-allocation` | Where does randomization operate? | assignments permitted inside each group |
| `complete-block` | Which blocks contain every planned treatment? | represented treatment set |
| `within-block-contrast` | What contrast survives holding the block constant? | difference between treatments at fixed block level |

## Root factorization

```text
blocked-experiment
  := background factor chosen in advance
   x units sharing a block level
   x assignments permitted inside each group
   x represented treatment set
   x difference between treatments at fixed block level
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Treatment and block | a label shared by several observations | Ask which factor the experiment aims to compare and which factor organizes comparisons under similar conditions. |

## Dependencies and stopping boundary

Assignment describes how units get a treatment. Blocking specifies which comparisons control a chosen nuisance factor. An incomplete block design can support other estimable comparisons under its own plan.

## Selection procedure

**Worked example** · A printer compares two inks during a morning and evening shift. Both inks run in the morning. Only blue runs in the evening.

Calculate the morning difference. Treat an evening contrast as unavailable from the observed pairs.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Treatment list | Find within-block comparisons before interpreting pooled means. |

## Failure signs

All evening observations are pooled with one ink and called an ink effect.

## Cross-references

- [Experimental manipulation and observational comparison](experimental-comparison.md)
- [Random assignment and allocation concealment](random-allocation.md)
- [Split-plot design and assignment strata](split-plot-design.md)

## Sources and provenance

- [Blocking – STAT 503 — Design of Experiments](https://online.stat.psu.edu/stat503/Lesson04) · online.stat.psu.edu
- [A Glossary of DOE Terminology](https://www.itl.nist.gov/div898/handbook/pri/section7/pri7.htm) · www.itl.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
