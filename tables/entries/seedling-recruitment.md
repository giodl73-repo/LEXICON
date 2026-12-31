# Germination, emergence and recruitment

Status: candidate anchor entry

## Orientation

A seed can germinate before a shoot appears above the soil. An emerged seedling can disappear before the census. Recruitment counts entrants to a defined class, such as seedlings still present at the end of a season.

**Where did a cohort of seeds cease to contribute new plants?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `seed-supply` | Were seeds present at the start? | seed availability in the observation area |
| `germination-event` | Which observations show germination? | resumption of embryo growth under the study definition |
| `seedling-emergence` | How many shoots appeared? | appearance above the substrate |
| `seedling-establishment` | Which seedlings reached the survival threshold? | persistence to a specified stage or date |
| `recruitment-census` | What qualified a new individual for the count? | entry to a defined population class |

## Root factorization

```text
seedling-recruitment
  := seed availability in the observation area
   x resumption of embryo growth under the study definition
   x appearance above the substrate
   x persistence to a specified stage or date
   x entry to a defined population class
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Low germination and low establishment | few plants in the final count | Track a common cohort across germination and the later survival criterion. |

## Dependencies and stopping boundary

Disturbance describes the site change. Recruitment asks which entrants survived to a particular threshold. An ending count alone cannot locate the loss.

## Selection procedure

**Worked example** · A clearing has 40 observed germinations, 30 emergent shoots and 18 living seedlings at the census.

Separate ten without recorded emergence from twelve later losses. Check missed observations before assigning causes.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Seedling census | Link the intermediate counts to the same cohort. |

## Failure signs

An empty final quadrat is taken to mean that no seed germinated.

## Cross-references

- [Ecological scale and disturbance regime](ecological-disturbance.md)
- [Organism, Cell, Gene, Development, Metabolism, and Disease Mechanism](organism-cell-gene-development-metabolism-disease-mechanism.md)
- [Seed dispersal and the seed shadow](seed-dispersal.md)

## Sources and provenance

- [Seed and Seedling Biology](https://extension.psu.edu/seed-and-seedling-biology) · extension.psu.edu
- [USDA Forest Service, seed production and establishment](https://research.fs.usda.gov/download/treesearch/21396.pdf#page=8) · research.fs.usda.gov
- [Key factors for evaluating corn stand establishment](https://blog-crop-news.extension.umn.edu/2019/05/key-factors-for-evaluating-corn-stand.html) · blog-crop-news.extension.umn.edu

The example is synthetic. The choice of distinctions and their application are editorial.
