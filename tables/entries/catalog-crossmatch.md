# Catalog cross-matching and source association

Status: candidate anchor entry

## Orientation

Cross-matching associates records across surveys using identifying evidence such as positions, uncertainties and observation epochs. A close pair can be ambiguous in a crowded field. One survey may resolve several objects where another records a blend.

**Which detections in different catalogs refer to the same source?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `match-candidate-set` | Which records could be counterparts? | search neighborhood and selection criteria |
| `epoch-propagation` | Where should a moving source appear at the second epoch? | position change between catalog dates |
| `positional-match-residual` | How closely do the positions agree after alignment? | offset and location uncertainty |
| `blend-ambiguity` | Could a single record represent several objects? | different resolving power and source multiplicity |
| `association-disposition` | Which link is safe to reuse for this inquiry? | selected, ambiguous or unmatched status |

## Root factorization

```text
catalog-crossmatch
  := search neighborhood and selection criteria
   x position change between catalog dates
   x offset and location uncertainty
   x different resolving power and source multiplicity
   x selected, ambiguous or unmatched status
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Nearest neighbor and same source | small apparent separation | Adjust for epoch and uncertainty, then inspect competing sources inside the search area. |

## Dependencies and stopping boundary

Entity identity supplies the distinction between objects and labels. This entry evaluates an observational association across catalogs. A change of identifier alone establishes neither continuity nor a split.

## Selection procedure

**Worked example** · An old plate lists one object. A deeper survey resolves a close pair inside the original positional uncertainty.

Record both candidates and the difference in resolution. Seek another discriminating measurement before joining brightness histories.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Cross-reference table | Retain competing candidates and their epoch-dependent offsets. |

## Failure signs

The nearest coordinate wins automatically even when both candidates fall within the error region.

## Cross-references

- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Authority record and name disambiguation](name-authority-control.md)
- [Record linkage, false links and missed links](record-linkage-quality.md)

## Sources and provenance

- [Cross-matching Gaia objects](https://dms.cosmos.esa.int/COSMOS/doc_fetch.php?id=488339#page=2) · dms.cosmos.esa.int
- [How does Gaia study the Milky Way?](https://www.esa.int/articles/about-us/directorates/science/gaia/how-does-gaia-study-the-milky-way) · www.esa.int
- [Astropy, matching coordinates against a sky catalog](https://docs.astropy.org/en/latest/api/astropy.coordinates.match_coordinates_sky.html) · docs.astropy.org

The example is synthetic. The choice of distinctions and their application are editorial.
