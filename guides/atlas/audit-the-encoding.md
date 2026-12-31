# Can these two panels share a visual comparison?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `audit-the-encoding`

**For whom** · A designer checking what a reader can infer across two displays.

Identify the data unit carried by each mark. Then choose the visual feature the reader will compare and recover its mapping in each panel. Try a single familiar value in both panels as a check on the interpretation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit represented on the second panel | matches | Unit on the first panel | — |
| Mapping | Second panel encoding | matches | Encoding the comparison requires | — |

**Where to stop** · Matching mappings permit a particular comparison. They leave the quality of the underlying data and the choice of design open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Archive axes

**Can the editor compare the heights of two equal rises in the archive charts?**

Both panels track the number of loans each day. The first has a linear vertical scale of ten loans per centimeter. The second has a tenfold rise per centimeter. The caption claims equal rises mean equal additional loans.

| Competing reading | Initially | After the change |
|---|---|---|
| The equal rises represent equal additions. | rejected | selected |
| The scales assign different meanings to vertical distance. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | daily loans | daily loans | pass (unchanged) |
| Mapping | tenfold per centimeter | ten loans per centimeter | fail → pass |

**Why these senses matter**

- Unit · [axis domain](../../tables/entries/axis-transformation.md) — The count and reporting period agree.
- Mapping · [tick interval](../../tables/entries/axis-transformation.md) — The second panel encodes a ratio where the caption expects a difference.
- Context · [measurement unit](../../tables/entries/quantity-value-unit-conversion.md) — Both panels count loans. The mismatch arises after the counts have been measured.

**Initial reading** · The caption cannot turn a ratio into a fixed increment. Read the two changes from the labels.

**Change one input** · The designer redraws the second panel with the same linear spacing as the first and rechecks the rises.

**Second panel encoding** · tenfold per centimeter → ten loans per centimeter. All other check inputs stay fixed.

**Revised reading** · A centimeter now represents ten loans in each panel. Compare the newly drawn lengths because the old visual equality may have disappeared.

Trace `archive-axes-initial` (incomplete) → `archive-axes-revised` (complete).

## Shared green

**Do dark green counties on both sheets meet the same coverage threshold?**

Both sheets report the percentage of households served. Their legends originally assign dark green to at least 80 percent. The printer proposes a single shared legend.

| Competing reading | Initially | After the change |
|---|---|---|
| One legend can describe both sheets. | selected | rejected |
| The second sheet might use its own class breaks. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | household coverage percent | household coverage percent | pass (unchanged) |
| Mapping | at least 80 | at least 80 | pass → fail |

**Why these senses matter**

- Unit · [sequential color ramp](../../tables/entries/color-scale.md) — Both displays order the same measure.
- Mapping · [legend break](../../tables/entries/color-scale.md) — The boundary determines which values appear in green.
- Context · [evaluation scale](../../tables/entries/evaluation-measure-scale-criterion.md) — A common scale must give the same category to the same percentage.

**Initial reading** · The original green class supports one threshold. Check the final output before printing.

**Change one input** · After a district change the second sheet is reclassified and its green class starts at 60 percent.

**Second panel encoding** · at least 80 → at least 60. All other check inputs stay fixed.

**Revised reading** · Use separate legends or restore common breaks. Green alone no longer supports the 80 percent claim.

Trace `shared-green-initial` (complete) → `shared-green-revised` (incomplete).

## Forest tiles

**Can the second raster be read with the original forest-class legend?**

The maps are displayed on the same target grid. The first uses nearest-neighbor assignment of cover classes. The second interpolates numeric codes. The comparison requires preservation of the original categorical labels by the specified copying rule.

| Competing reading | Initially | After the change |
|---|---|---|
| Both maps can be decoded with the original legend. | rejected | selected |
| The second grid may contain values outside the class list. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | cover class | cover class | pass (unchanged) |
| Mapping | bilinear interpolation | nearest neighbor | fail → pass |

**Why these senses matter**

- Unit · [categorical raster code](../../tables/entries/raster-resampling.md) — The integers identify classes without a quantitative distance between codes.
- Mapping · [resampling kernel](../../tables/entries/raster-resampling.md) — Interpolation mixes the numeric labels of adjacent cells.
- Context · [cartographic aggregation](../../tables/entries/map-generalization.md) — Combining labels for display needs a stated interpretation of the resulting categories.

**Initial reading** · A fractional code has no defined class here. Recover the source labels before using the legend.

**Change one input** · The analyst regenerates the second grid by selecting the nearest original cell for each output center.

**Second panel encoding** · bilinear interpolation → nearest neighbor. All other check inputs stay fixed.

**Revised reading** · The copied codes can use the original legend. Boundary position remains sensitive to the new alignment.

Trace `forest-tiles-initial` (incomplete) → `forest-tiles-revised` (complete).

## Midnight level

**Can the two panels be compared as daily high water?**

Each panel is labeled in meters above the same mark. The first shows daily maxima. The second export carries a daily date but its summary code was lost.

| Competing reading | Initially | After the change |
|---|---|---|
| Both panels show the high for each day. | unresolved | rejected |
| One panel might contain a single scheduled reading. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | local day | local day | pass (unchanged) |
| Mapping | **unknown** | daily maximum | unresolved → fail |

**Why these senses matter**

- Unit · [reporting bucket](../../tables/entries/temporal-aggregation.md) — The reporting windows begin and end together.
- Mapping · [temporal reducer](../../tables/entries/temporal-aggregation.md) — A daily date alone leaves the operation open.
- Context · [stock](../../tables/entries/stock-flow-balance.md) — A water level records a state that can vary inside a day.

**Initial reading** · The unit and window match. Recover the export rule before comparing peaks.

**Change one input** · The original settings show that the second panel takes only the midnight value.

**Second panel encoding** · **unknown** → midnight reading. All other check inputs stay fixed.

**Revised reading** · Use the second series for midnight comparisons. Recompute daily highs from finer readings if available.

Trace `midnight-level-initial` (incomplete) → `midnight-level-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
