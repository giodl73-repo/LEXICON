# Page segmentation and reading order

Status: candidate anchor entry

## Orientation

Segmentation separates a page into areas such as columns, headings and captions. Reading order connects those areas into one or more sequences. Accurate recognition of the words in each area does not guarantee a readable sequence.

**Why does the transcript jump between newspaper columns?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `page-region` | Which marks form one text area? | bounded zone of the page |
| `region-label` | What job does the area perform? | heading, body, caption or marginal note |
| `reading-transition` | Which region follows which? | directed link in the reading path |
| `layout-reference` | Which sequence is expected? | documented editorial reading order |
| `transition-score` | How many expected links survive? | share of matched region transitions |

## Root factorization

```text
page-reading-order
  := bounded zone of the page
   x heading, body, caption or marginal note
   x directed link in the reading path
   x documented editorial reading order
   x share of matched region transitions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Segmentation and sequencing | both concern text blocks | Check the boundaries first and the links between regions separately. |

## Dependencies and stopping boundary

An indexing unit can be a page even when reading follows one column at a time. Some layouts support several defensible paths.

## Selection procedure

**Worked example** · Two recognized columns are exported one horizontal row at a time. Words from the right interrupt each line on the left.

Check the region sequence before asking for another recognition pass.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Page image | Test a reader's path through correctly transcribed areas. |

## Failure signs

A low word error count is used to clear a scrambled article.

## Cross-references

- [Indexing and retrieval unit](indexing-retrieval-unit.md)
- [Metadata assertion and description granularity](metadata-scope.md)
- [Access copy and preservation surrogate](preservation-surrogate.md)
- [OCR accuracy and the unit of error](ocr-accuracy.md)

## Sources and provenance

- [ALTO technical metadata for OCR, Library of Congress](https://loc.gov/standards/alto/techcenter/structure.html) · loc.gov
- [ALTO layout specifications, Library of Congress](https://www.loc.gov/standards/alto/techcenter/layout.html) · www.loc.gov
- [Quality assurance, OCR-D](https://ocr-d.de/en/spec/ocrd_eval) · ocr-d.de

The example is synthetic. The choice of distinctions and their application are editorial.
