# Does this water allowance cover the stated use?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `audit-a-field-water-budget`

**For whom** · An irrigation analyst evaluating an existing seasonal account.

Locate the water at the relevant boundary, identify the time and area, and convert volumes to equivalent depths over that area. Compare the recorded amount with the allowance and check whether the two depths describe the same quantity.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Quantity | Kind of water depth reported | matches | Kind of depth in the allowance | — |
| Depth | Depth charged to this account | is at most | Maximum in the account | millimeters |

**Where to stop** · These comparisons audit a stated budget. They do not establish crop requirements, prescribe irrigation or show how a change affects other water users.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Canal limit

**Does the field delivery fit the monthly ledger allowance?**

A ledger charges 85 millimeters over one parcel against a 90 millimeter field allowance. The meter column is labeled diversion. The accountant needs evidence at the field boundary.

| Competing reading | Initially | After the change |
|---|---|---|
| The ledger establishes compliance with the field delivery allowance. | rejected | selected |
| The column could describe upstream diversion. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | diversion | field delivery | fail → pass |
| Depth | 85 | 90 | pass (unchanged) |

**Why these senses matter**

- Quantity · [field delivery](../../tables/entries/irrigation-efficiency.md) — The allowance is expressed at the field gate.
- Depth · [conveyance efficiency](../../tables/entries/irrigation-efficiency.md) — The depth comparison has meaning only at the required boundary.
- Context · [flow](../../tables/entries/stock-flow-balance.md) — The boundary determines which flow enters the monthly account.

**Initial reading** · The number lies within the allowance but carries the wrong boundary label.

**Change one input** · The instrument register identifies the meter at the field gate and corrects the label.

**Kind of water depth reported** · diversion → field delivery. All other check inputs stay fixed.

**Revised reading** · The recorded delivery is five millimeters within the allowance for that parcel and month.

Trace `canal-limit-initial` (incomplete) → `canal-limit-revised` (complete).

## Lower layer

**Is root-zone depletion within the trial's 40 millimeter reporting band?**

The trial uses a declared 40 millimeter band to classify observations. The root-zone record shows a 46 millimeter deficit across the included layers.

| Competing reading | Initially | After the change |
|---|---|---|
| The observation belongs inside the band. | rejected | selected |
| The recorded deficit exceeds the trial boundary. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | root zone | root zone | pass (unchanged) |
| Depth | 46 | 40 | fail → pass |

**Why these senses matter**

- Quantity · [effective rooting depth](../../tables/entries/available-soil-water.md) — The reporting rule is confined to rooted layers.
- Depth · [root zone depletion](../../tables/entries/available-soil-water.md) — Current deficit is compared with the declared band.
- Context · [stock](../../tables/entries/stock-flow-balance.md) — A deficit is relative to the reference stock at field capacity.

**Initial reading** · The record is six millimeters beyond the band.

**Change one input** · A corrected layer thickness changes the integrated deficit to 38 millimeters without changing which layers are rooted.

**Depth charged to this account** · 46 → 38. All other check inputs stay fixed.

**Revised reading** · Classify this observation inside the study band. The band is a reporting convention for this trial.

Trace `lower-layer-initial` (incomplete) → `lower-layer-revised` (complete).

## Weekly depth

**Is the standard crop estimate within the demonstration plot budget?**

The worksheet gives 28 millimeters of standard crop evapotranspiration this week. The plot budget permits 30 on that same basis. The workbook cites a stage coefficient.

| Competing reading | Initially | After the change |
|---|---|---|
| The model estimate falls within the crop budget. | selected | rejected |
| An incorrect coefficient might put the estimate above budget. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | standard crop | standard crop | pass (unchanged) |
| Depth | 28 | 30 | pass → fail |

**Why these senses matter**

- Quantity · [reference evapotranspiration](../../tables/entries/crop-evapotranspiration.md) — The plot budget uses a crop-adjusted reference depth.
- Depth · [crop coefficient](../../tables/entries/crop-evapotranspiration.md) — The chosen stage coefficient determines the weekly crop depth.
- Context · [model](../../tables/entries/model-representation-simulation.md) — The comparison concerns a modeled surface under defined conditions.

**Initial reading** · The workbook gives two millimeters of remaining margin for the modeled crop.

**Change one input** · The author corrects the stage coefficient and the same weather series now gives 32 millimeters.

**Depth charged to this account** · 28 → 32. All other check inputs stay fixed.

**Revised reading** · The revised estimate is two millimeters above the budget. Actual field loss remains a separate question.

Trace `weekly-depth-initial` (complete) → `weekly-depth-revised` (incomplete).

## Plot bonus

**Does the productivity report qualify under the trial's consumption cap?**

The incentive trial requires a stated seasonal consumption depth of at most 100 millimeters on the credited area. A plot's output ledger reports 105 millimeters of delivered irrigation.

| Competing reading | Initially | After the change |
|---|---|---|
| The plotted water figure satisfies the consumption condition. | rejected | rejected |
| The report may be charging the wrong water stream. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | delivery | consumption | fail (unchanged) |
| Depth | 105 | 100 | fail → pass |

**Why these senses matter**

- Quantity · [water denominator](../../tables/entries/crop-water-productivity.md) — A delivered volume and a consumed volume can differ.
- Depth · [productive interval](../../tables/entries/crop-water-productivity.md) — The cap applies over the same production season.
- Context · [consumption](../../tables/entries/operational-resource-capacity-demand.md) — The report must establish use within the selected consumption boundary.

**Initial reading** · The figure is above the cap and describes a different quantity. Consumption itself is unknown.

**Change one input** · The delivery office removes a duplicate meter entry and revises the delivery total to 98 millimeters.

**Depth charged to this account** · 105 → 98. All other check inputs stay fixed.

**Revised reading** · The numerical test now passes for delivery. The report still lacks consumption on the credited area.

Trace `plot-bonus-initial` (incomplete) → `plot-bonus-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
