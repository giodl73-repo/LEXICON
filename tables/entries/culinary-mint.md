# Mint, spearmint and peppermint in a recipe

Status: candidate anchor entry

## Orientation

Mint can refer to several culinary plants in the genus Mentha. Peppermint, Mentha × piperita, is one of them. Spearmint is another familiar kitchen choice. Their aromas differ. Peppermint often gives a more forceful cooling impression. The wording can identify a category while the intended dish calls for a narrower flavor.

**If a recipe says mint, does peppermint count?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `herb-family-name` | Is mint being used broadly in the recipe? | culinary category |
| `named-mint` | Which mint is in the packet? | identified kind |
| `fresh-herb-form` | Is the ingredient fresh leaf, dried leaf or a concentrate? | physical preparation |
| `cooling-character` | How prominent is the cooling impression? | sensory profile |
| `dish-substitution` | Would this change preserve the intended balance? | culinary acceptability |

## Root factorization

```text
culinary-mint
  := culinary category
   x identified kind
   x physical preparation
   x sensory profile
   x culinary acceptability
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Member of a category and suitable substitute | both herbs may be called mint | Ask whether the recipe depends on a particular aroma, quantity and form. A category match is only the first check. |

## Dependencies and stopping boundary

The common name on a packet can be imprecise. Use identified culinary ingredients and keep concentrated flavorings separate from fresh-leaf amounts.

## Selection procedure

**Worked example** · A salad recipe asks for mild fresh mint and the shop has peppermint leaves and spearmint leaves.

A small comparison portion can reveal whether the stronger cooling impression overwhelms the dish. Choose the leaf and amount for that flavor role.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Ingredient glossary | Explain how a correct plant name can still lead to an unexpected taste. |

## Failure signs

A cook substitutes a spoonful of extract for a spoonful of chopped leaves because the label says mint.

## Cross-references

- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Similarity, Difference, Analogy, Equivalence, and Match](similarity-difference-analogy-equivalence-match.md)
- [Chemical Entity, Substance, Compound Class, Mixture, and Solution](chemical-substance-classification.md)
- [Onions, garlic and the order of cooking](aromatic-sequence.md)

## Sources and provenance

- [University of California, culinary mints](https://ipm.ucanr.edu/home-and-landscape/mint/) · ipm.ucanr.edu
- [Royal Horticultural Society, peppermint](https://www.rhs.org.uk/plants/11050/mentha-%C3%97-piperita/details) · www.rhs.org.uk

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
