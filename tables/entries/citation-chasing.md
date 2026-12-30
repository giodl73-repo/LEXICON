# Backward and forward citation searching

Status: candidate anchor entry

## Orientation

Follow a paper’s reference list backward to sources it cites. Follow a cited-by index forward to later works that cite it. Search alternate versions and inspect the citing passages for actual engagement. Repeat from relevant neighbors while tracking which seeds and dates you covered.

**How do I find papers that responded to this one?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `citation-seed` | Which version starts the search? | starting record |
| `backward-chain` | Which earlier works does it cite? | outgoing references |
| `forward-chain` | Which papers cite the seed? | incoming references |
| `chain-coverage` | Which indexes and versions expose those links? | sources searched |
| `citation-function` | What is the citing passage doing? | use, criticism or mention |

## Root factorization

```text
citation-chasing
  := starting record
   x outgoing references
   x incoming references
   x sources searched
   x use, criticism or mention
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Reference and response | a link between papers | Read the direction of the link and the context of the citing sentence. |

## Dependencies and stopping boundary

Evidence transmission may occur without a citation. A citation itself can criticize or merely list an earlier claim.

## Selection procedure

**Worked example** · A method paper from 2012 cites a survey from 2008. A replication published in 2018 cites the 2012 method.

Start at the method paper. Its bibliography yields the survey. Its cited-by record can lead to the replication. Read the latter for what was tested.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Reference list | Choose the direction that can expose later criticism or reuse. |

## Failure signs

An author searches only a paper’s own bibliography for subsequent objections.

## Cross-references

- [Epistemic dependence and testimony](testimony-dependence.md)
- [Data citation, versions and subsets](data-version-citation.md)
- [Search intent and relevance judgment](search-relevance.md)
- [Citation counts, fields and time windows](citation-window.md)

## Sources and provenance

- [UEA Library, advanced searching](https://uea-uk.libguides.com/skills-guide/advanced-searching/step-six) · uea-uk.libguides.com
- [University of Melbourne, citation searching](https://unimelb.libguides.com/c.php?g=677555&p=6916598) · unimelb.libguides.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
