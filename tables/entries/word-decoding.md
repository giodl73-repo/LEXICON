# Familiar word recognition and decoding new spellings

Status: candidate anchor entry

## Orientation

Some models distinguish access to stored word forms from assembling a pronunciation using smaller spelling units. An unfamiliar pronounceable string can probe how well a reader generalizes spelling patterns. A familiar word with an unusual pronunciation can probe learned exceptions. Other models learn both patterns within one network.

**Can reading known words establish that someone can sound out new ones?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `word-familiarity` | Has this exact spelling been seen before? | prior lexical exposure |
| `spelling-regularity` | Does the usual sound mapping fit this item? | consistency of spelling and sound |
| `novel-string` | Could the reader rely on a stored whole-word pronunciation? | unfamiliar test item |
| `decoding-score` | How many pronunciations meet the declared scoring rule? | performance on transfer items |
| `route-comparison` | Which rival accounts predict different errors? | evidence about processing pathways |

## Root factorization

```text
word-decoding
  := prior lexical exposure
   x consistency of spelling and sound
   x unfamiliar test item
   x performance on transfer items
   x evidence about processing pathways
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Recognition and decoding | a spoken response to print | Compare familiar exceptions with unfamiliar regular strings under a transparent scoring rule. |

## Dependencies and stopping boundary

Pronunciation can vary by dialect and invented spellings may allow several readings. A classroom probe alone cannot identify an individual’s mechanism.

## Selection procedure

**Worked example** · A child reads ten practiced labels perfectly. A teacher wants to know whether the child can use the same letter patterns in new combinations.

Try unfamiliar pronounceable items with several reasonable responses accepted in advance. Keep performance on practiced labels as a separate result.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Word list | Choose a probe that cannot be passed solely by memorizing the training list. |

## Failure signs

A test reuses the exact practice cards and claims general decoding skill.

## Cross-references

- [Recognition, recall and the cues supplied](recognition-recall.md)
- [Transfer of learning across tasks](learning-transfer.md)
- [Stimulus generalization and discrimination](stimulus-generalization.md)
- [Inner speech and subvocalization in silent reading](inner-speech-reading.md)

## Sources and provenance

- [Pathway control in visual word processing](https://pmc.ncbi.nlm.nih.gov/articles/PMC2809422/) · pmc.ncbi.nlm.nih.gov
- [Sublexical orthography and phonology during reading](https://pmc.ncbi.nlm.nih.gov/articles/PMC4152910/) · pmc.ncbi.nlm.nih.gov
- [Phonological coding during reading](https://pmc.ncbi.nlm.nih.gov/articles/PMC4211933/) · pmc.ncbi.nlm.nih.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
