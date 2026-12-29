# Measured building surveys and closure checks

Status: candidate anchor entry

## Orientation

A survey can record a continuous span and the parts that make it up. Their difference provides a closure check when every part covers the same line exactly once. A mismatch calls for investigation before adjustment.

**Do the individual bays add up to the full wall measurement?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `survey-baseline` | Which points define the overall run? | fixed endpoints for the survey |
| `survey-segment` | What interval was measured separately? | observed segment on the baseline |
| `span-coverage` | Are any pieces missing or counted twice? | completeness of the chain |
| `closure-discrepancy` | How far does the sum miss the overall reading? | difference between routes to the span |
| `survey-adjustment` | What changed when the record was reconciled? | correction with retained field evidence |

## Root factorization

```text
survey-closure
  := fixed endpoints for the survey
   x observed segment on the baseline
   x completeness of the chain
   x difference between routes to the span
   x correction with retained field evidence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Closure and accuracy | a check on measured lengths | Look for independent control outside the measurements being summed. |

## Dependencies and stopping boundary

An as-built record describes the object at survey. Closure checks internal agreement. A common scale error can survive every sum.

## Selection procedure

**Worked example** · Three widths of 920, 915 and 925 mm total 2,760 mm. A continuous measure gives 2,765 mm.

Record the 5 mm discrepancy and check junctions before allocating any difference to a bay.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Field notes | Compare a chained total with its independent check. |

## Failure signs

The last bay absorbs every unexplained discrepancy.

## Cross-references

- [Drawing, model, and built realization](architectural-representation.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Metrological traceability and the calibration chain](metrological-traceability.md)
- [Detail dimensions and the faces of a joint](detail-dimension.md)

## Sources and provenance

- [Historic American Buildings Survey (HABS) Drawing Guidelines](https://www.nps.gov/subjects/heritagedocumentation/upload/HABS-Guidelines-Measured-Drawings_508.pdf#page=6) · www.nps.gov
- [Drawing for Understanding, Historic England](https://historicengland.org.uk/images-books/publications/drawing-for-understanding/) · historicengland.org.uk

The example is synthetic. The choice of distinctions and their application are editorial.
