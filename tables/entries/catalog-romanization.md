# Romanization rules and catalog spellings

Status: candidate anchor entry

## Orientation

Romanization represents a written language in Latin letters. Cataloging rules can specify readings, word division, punctuation and treatment of names. A catalog may also retain earlier forms as routes for finding the same material.

**Why do two catalog records give different Latin-letter forms of a title?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `romanization-policy` | Which table and version govern the record? | identified romanization scheme |
| `romanized-reading` | Which reading supplied the letters? | reading chosen in context |
| `romanized-word-division` | How are the syllables grouped? | spacing rule applied to the title |
| `romanized-name` | Which form appears in the catalog? | recorded Latin-letter access form |
| `earlier-romanization` | What evidence connects the older form? | documented alternative route to the record |

## Root factorization

```text
catalog-romanization
  := identified romanization scheme
   x reading chosen in context
   x spacing rule applied to the title
   x recorded Latin-letter access form
   x documented alternative route to the record
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Romanization and authorized name | both can appear in Latin script | Distinguish the conversion rule from the authority record that chooses an access point. |

## Dependencies and stopping boundary

Transliteration into scripts other than Latin falls outside romanization. One name form can serve multiple people, and spacing alone cannot settle identity.

## Selection procedure

**Worked example** · A library retains an older spelling in an index after a cataloging change joins two parts of a place name.

Consult the dated table for the new form and the cross-reference for the older one before splitting the entry.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Alphabetical index | Locate a change in the scheme, the reading or the catalog decision. |

## Failure signs

Two different cataloging conventions are read as two different works.

## Cross-references

- [Authority record and name disambiguation](name-authority-control.md)
- [Phone, Phoneme, Grapheme, Orthography, and Pronunciation](phone-phoneme-grapheme-orthography-pronunciation.md)
- [Metadata assertion and description granularity](metadata-scope.md)
- [Logical order and display order in bidirectional text](bidirectional-text.md)

## Sources and provenance

- [ALA-LC Romanization Tables, Library of Congress](https://catdir.loc.gov/catdir/cpso/roman.html) · catdir.loc.gov
- [Chinese romanization, Library of Congress](https://www.loc.gov/catdir/pinyin/romx110.pdf#page=1) · www.loc.gov
- [Policies for cataloging Chinese material, Library of Congress](https://www.loc.gov/catdir/pinyin/romx311.pdf#page=1) · www.loc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
