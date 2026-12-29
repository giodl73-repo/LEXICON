# Species richness and evenness

Status: candidate anchor entry

## Orientation

Richness counts distinct species observed under a sampling design. Evenness describes how similar their relative abundances are. A diversity measure can combine both in a way that gives more or less influence to rare species.

**Can two communities contain the same species and differ in diversity?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `observed-richness` | How many species were distinguished? | distinct species in the sample |
| `relative-abundance` | What fraction belongs to each species? | share of recorded individuals per species |
| `community-evenness` | How similar are the species abundances? | balance among those shares |
| `diversity-weighting` | How strongly do scarce species affect this comparison? | sensitivity of the chosen measure to rarity |
| `sampling-completeness` | Which part of the community might the sample miss? | extent of detection across the community |

## Root factorization

```text
species-diversity
  := distinct species in the sample
   x share of recorded individuals per species
   x balance among those shares
   x sensitivity of the chosen measure to rarity
   x extent of detection across the community
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Greater richness and greater evenness | a diverse assemblage | Hold the species list fixed and compare the distribution of individuals across it. |

## Dependencies and stopping boundary

A community identifies the organisms considered together. Comparing diversity adds a sampling design, a counting rule and a choice of weighting.

## Selection procedure

**Worked example** · One square holds 25 individuals of each of four species. Another holds 97 of one and one of each of three others.

Both have observed richness four. The first has the more even distribution.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Species checklist | Put counts and effort beside each name before comparing diversity. |

## Failure signs

A longer checklist from a larger sample is claimed to prove a more even community.

## Cross-references

- [Ecosystem, Habitat, Ecological Niche, Food Web, and Ecological Interdependence](ecosystem-habitat-niche-food-web-interdependence.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Habitat use and resource selection](resource-selection.md)

## Sources and provenance

- [Gotelli and Colwell, comparing species richness](https://sep.csumb.edu/class/ENVS550/s3/lit/LinearModels/2001/Gotelli%2BGolwell_2001_Richness.pdf#page=3) · sep.csumb.edu
- [USGS Thesaurus, species diversity](https://apps.usgs.gov/thesaurus/term-simple.php?code=1089&thcode=2) · apps.usgs.gov
- [Community Ecology - Biology 2e — OpenStax](https://openstax.org/books/biology-2e/pages/45-6-community-ecology) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
