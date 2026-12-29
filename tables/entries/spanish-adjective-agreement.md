# Spanish adjective agreement in gender and number

Status: candidate anchor entry

## Orientation

In an ordinary Spanish noun phrase, a modifying adjective agrees in gender and number with its noun. Some adjectives show different endings for masculine and feminine. Others use one form for both while still distinguishing number. Identify the adjective's pattern before changing it.

**Which form of a Spanish adjective fits the noun it modifies?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `agreement-controller` | Which noun does the adjective modify? | noun determining the features here |
| `grammatical-gender` | What gender does the noun have? | gender feature of the noun |
| `grammatical-number` | How many are represented grammatically? | singular or plural specification |
| `adjective-paradigm` | Is gender distinguished in this pattern? | forms available for this adjective |
| `agreement-realization` | Which available form fits both features? | form expressing the required features |

## Root factorization

```text
spanish-adjective-agreement
  := noun determining the features here
   x gender feature of the noun
   x singular or plural specification
   x forms available for this adjective
   x form expressing the required features
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Agreement and visible ending | features of a noun phrase | Check the adjective's forms before predicting agreement by copying the noun's final letters. |

## Dependencies and stopping boundary

Grammaticality is a judgment about a construction. This entry identifies one feature relation in Spanish noun phrases. Coordination and other special constructions need additional rules.

## Selection procedure

**Worked example** · Compare casa blanca, casas blancas and casas grandes.

Blanca changes for gender and number. Grande marks the plural here while its singular form serves both genders.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Language exercise | Swap the noun and vary number one step at a time. |

## Failure signs

A learner invents granda to make a visible match with casa.

## Cross-references

- [Syntax, Grammar, Acceptability, Grammaticality, and Usage](syntax-grammar-acceptability-grammaticality-usage.md)
- [Morpheme, Inflection, Derivation, Compounding, and Word Formation](morpheme-inflection-derivation-compounding-word-formation.md)
- [Lexeme, Word, Phrase, Clause, Sentence, and Utterance](lexeme-word-phrase-clause-sentence-utterance.md)
- [French elision and the initial h](french-elision.md)

## Sources and provenance

- [Columbia University, Spanish adjective agreement](https://www.columbia.edu/~fms5/hadj.html) · www.columbia.edu
- [Central Oregon Community College, describing people and things](https://cocc.edu/departments/community-ed/cossi/files/beginning_high.pdf#page=23) · cocc.edu

The example is synthetic. The choice of distinctions and their application are editorial.
