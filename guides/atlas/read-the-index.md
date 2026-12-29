# Which comparison does this index or reference value permit?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-index`

**For whom** · An editor checking a numerical comparison before publication.

Identify the scale, place and reference period that give the number meaning. Match the basis of the proposed comparison to the source and look for the specific conversion or documentation it requires.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Base | Basis supplied | matches | Basis required | — |
| Conversion | Supporting information | includes | Required link | — |

**Where to stop** · An index summarizes a defined collection. It cannot establish the cost faced by every buyer or determine a suitable conversion for a different purpose.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Food share

**Does the four percent figure describe the town's teaching basket?**

Food rises ten percent and other prices stay fixed. The file claims a town basket with a food weight of four tenths. This simple calculation requires the town weight.

| Competing reading | Initially | After the change |
|---|---|---|
| The example supports a four percent town increase. | selected | rejected |
| The weight could come from a different population. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Base | town basket | town basket | pass → fail |
| Conversion | food weight 0.4 | food weight 0.4 | pass (unchanged) |

**Why these senses matter**

- Base · [consumer coverage](../../tables/entries/consumer-price-basket.md) — The proposed summary concerns the whole town basket.
- Conversion · [basket weight](../../tables/entries/consumer-price-basket.md) — The contribution is four percentage points under the fixed weights.
- Context · [weighted mean](../../tables/entries/statistical-summary-interval.md) — The category changes are combined using expenditure shares.

**Initial reading** · Four percent follows from the stated basket.

**Change one input** · The source identifies the weights as one family's spending pattern and supplies no town weights.

**Basis supplied** · town basket → one family basket. All other check inputs stay fixed.

**Revised reading** · Keep four percent as a family example. The town calculation requires town weights.

Trace `food-share-initial` (complete) → `food-share-revised` (incomplete).

## Flat grant

**Can the editor say the grant is unchanged in first-year prices?**

The grant rises from 100 to 110. The relevant index rises from 100 to 110. The editor converts the second amount to first-year prices by multiplying by 110 divided by 100.

| Competing reading | Initially | After the change |
|---|---|---|
| The worksheet demonstrates no real change. | rejected | selected |
| The worksheet applies the price ratio backward. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Base | first year prices | first year prices | pass (unchanged) |
| Conversion | current over reference | reference over current | fail → pass |

**Why these senses matter**

- Base · [constant price basis](../../tables/entries/real-nominal-value.md) — The requested basis is the first year.
- Conversion · [deflation calculation](../../tables/entries/real-nominal-value.md) — Converting back needs 100 divided by 110.
- Context · [relative change](../../tables/entries/comparative-quantity.md) — Relative price change determines how the amount is restated.

**Initial reading** · The conclusion may be correct but this worksheet cannot support it.

**Change one input** · The corrected cell multiplies 110 by 100 divided by 110.

**Supporting information** · current over reference → reference over current. All other check inputs stay fixed.

**Revised reading** · Both amounts are 100 in first-year prices. The corrected calculation supports no change on this measure.

Trace `flat-grant-initial` (incomplete) → `flat-grant-revised` (complete).

## Basket abroad

**Does the conversion support a household consumption volume of 150 common units?**

Expenditure is 300 local units. The table quotes two local units per common unit. The exercise requires a household consumption parity, but the heading says whole economy.

| Competing reading | Initially | After the change |
|---|---|---|
| The quotient 150 has the requested consumption meaning. | rejected | selected |
| The conversion uses an aggregate with wider scope. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Base | whole economy | household consumption | fail → pass |
| Conversion | two local per common | two local per common | pass (unchanged) |

**Why these senses matter**

- Base · [parity aggregate](../../tables/entries/purchasing-power-parity.md) — The parity's basket must match the intended comparison.
- Conversion · [parity quotation](../../tables/entries/purchasing-power-parity.md) — The orientation would support division by two.
- Context · [conversion factor](../../tables/entries/quantity-value-unit-conversion.md) — A numerical conversion factor is meaningful only with its direction and scope.

**Initial reading** · The quotient is arithmetic on the wrong series for this exercise.

**Change one input** · The published consumption table supplies the same quoted value for the required period.

**Basis supplied** · whole economy → household consumption. All other check inputs stay fixed.

**Revised reading** · Use 150 common units for this comparison. Coincidence of the two rates does not make their aggregates interchangeable.

Trace `basket-abroad-initial` (incomplete) → `basket-abroad-revised` (complete).

## Constant edition

**Can the editor print this number as a recommended physical constant from the specified edition?**

The handbook asks for a versioned recommended value in a named measurement unit. The table records the correct unit but identifies its number as a rounded design convention.

| Competing reading | Initially | After the change |
|---|---|---|
| The table supports the recommended-value label. | rejected | selected |
| The number may be a nominal convenience. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Base | specified measurement unit | specified measurement unit | pass (unchanged) |
| Conversion | nominal design value | evaluated recommendation | fail → pass |

**Why these senses matter**

- Base · [quantitative measurement route](../../tables/entries/number-numeral-quantity-magnitude-measurement.md) — The numerical magnitude is meaningful on this unit basis.
- Conversion · [recommended value](../../tables/entries/physical-constant.md) — The label requires evidence of a recommendation in the named edition.
- Context · [parity quotation](../../tables/entries/purchasing-power-parity.md) — As with a quoted conversion, the number must carry its reference and meaning.

**Initial reading** · Use the nominal label and leave the recommendation open.

**Change one input** · The editor consults the named edition and replaces the nominal value with its documented evaluated recommendation.

**Supporting information** · nominal design value → evaluated recommendation. All other check inputs stay fixed.

**Revised reading** · Print the revised number with the unit and edition. Preserve the distinction between a recommendation and an exact definition.

Trace `constant-edition-initial` (incomplete) → `constant-edition-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
