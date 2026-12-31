# How many distinct contributions did a plot supply?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-a-diversified-plot`

**For whom** · A reader comparing the variety and productivity of land uses.

List the components the comparison requires. Count eligible components once at the intended scale, then inspect the reference used for each contribution. Keep simultaneous mixtures separate from successive uses of the same ground.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Components | Distinct eligible components recorded | is at least | Components needed for the comparison | components |
| Reference | Reference used in the account | matches | Reference required by the question | — |

**Where to stop** · Meeting a minimum count establishes the scope of a comparison. A claim about benefits still needs the distribution of abundances, yields or costs.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Meadow list

**Can the second meadow enter a comparison restricted to four or more species under equal effort?**

Both meadows have ten equal-area quadrats. The first has five recorded species. The second lists four after merging repeat observations. The comparison requires four distinct species per meadow.

| Competing reading | Initially | After the change |
|---|---|---|
| The second meadow meets the comparison rule. | selected | rejected |
| Two names may represent one species. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Components | 4 | 4 | pass → fail |
| Reference | ten quadrats | ten quadrats | pass (unchanged) |

**Why these senses matter**

- Components · [observed richness](../../tables/entries/species-diversity.md) — The smaller list determines eligibility in this exercise.
- Reference · [sampling completeness](../../tables/entries/species-diversity.md) — Matched effort defines the sampling reference.
- Context · [ecological community](../../tables/entries/ecosystem-habitat-niche-food-web-interdependence.md) — The claim concerns composition within each sampled community.

**Initial reading** · The second meadow meets the threshold on the recorded list. Evenness still needs counts.

**Change one input** · A review of the names confirms that two entries are synonyms for the same species.

**Distinct eligible components recorded** · 4 → 3. All other check inputs stay fixed.

**Revised reading** · Count three distinct species in the second meadow and exclude it from this restricted comparison.

Trace `meadow-list-initial` (complete) → `meadow-list-revised` (incomplete).

## Grain beans

**Can the trial compute a two-crop land equivalent against same-season stands?**

Grain and bean yields are recorded per mixed hectare. A comparable sole grain yield is available from this season. The only sole bean figure comes from an earlier season. The trial counts same-season controls only.

| Competing reading | Initially | After the change |
|---|---|---|
| Both component ratios can be calculated under the trial rule. | rejected | selected |
| A sole-crop benchmark is missing from this season. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Components | 1 | 2 | fail → pass |
| Reference | whole mixed hectare | whole mixed hectare | pass (unchanged) |

**Why these senses matter**

- Components · [sole crop reference](../../tables/entries/land-equivalent-ratio.md) — Every component needs its own eligible sole yield.
- Reference · [mixed component yield](../../tables/entries/land-equivalent-ratio.md) — The mixed outputs use the common land denominator.
- Context · [intercropping](../../tables/entries/crop-diversification.md) — The crops share space during the season rather than alternating across years.

**Initial reading** · The grain component is supported. The earlier bean stand falls outside the trial definition.

**Change one input** · An overlooked same-season bean control supplies a positive yield under the same field conditions.

**Distinct eligible components recorded** · 1 → 2. All other check inputs stay fixed.

**Revised reading** · Both partial ratios now have defined benchmarks. Add them to evaluate the land comparison.

Trace `grain-beans-initial` (incomplete) → `grain-beans-revised` (complete).

## Two seasons

**Does the table document two cycles relative to the farm's physical area?**

The ledger verifies a spring and autumn crop on the same plot. Its denominator is the sum of the two harvest areas. The question requires at least two cycles measured against the distinct plot area.

| Competing reading | Initially | After the change |
|---|---|---|
| The table supplies the requested physical-area comparison. | rejected | selected |
| The second use has also entered the denominator. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Components | 2 | 2 | pass (unchanged) |
| Reference | summed harvest areas | distinct plot area | fail → pass |

**Why these senses matter**

- Components · [harvest cycle](../../tables/entries/cropping-intensity.md) — Two separate crop occupations meet the cycle requirement.
- Reference · [physical crop area](../../tables/entries/cropping-intensity.md) — Only physical area should enter the denominator once.
- Context · [area](../../tables/entries/geometric-measure.md) — The plot remains the same size through both uses.

**Initial reading** · The two cycles are genuine. The reported denominator prevents a physical-area interpretation.

**Change one input** · The land register replaces the accumulated areas with the single surveyed plot area.

**Reference used in the account** · summed harvest areas → distinct plot area. All other check inputs stay fixed.

**Revised reading** · The comparison now expresses both uses relative to the same physical ground.

Trace `two-seasons-initial` (incomplete) → `two-seasons-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
