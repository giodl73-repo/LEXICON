# What does a network condition score justify?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `choose-an-asset-comparison`

**For whom** · An infrastructure board evaluating claims based on inspection and preservation records.

Trace a network summary back to the asset measure, weighting rule and period it represents. Check which conditions or treatment paths the underlying records cover. Keep observed condition distinct from a forecast of future service.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Basis used for the result | matches | Basis in the board's question | — |
| Coverage | Components or scenarios documented | covers every item in | Components or scenarios required | — |

**Where to stop** · The examples concern interpretation of records and alternatives. No score here authorizes a repair, certifies safety or sets an operational threshold.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## River inventory

**Does the county's ten percent figure answer the deck-area question?**

The county lists all ten bridges with their classes and measured deck areas. Its ten percent figure counts structures. The board asks about the portion of area in the class.

| Competing reading | Initially | After the change |
|---|---|---|
| The published share uses the board's requested basis. | rejected | selected |
| The published figure gives each structure one vote. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | structures | deck area | fail → pass |
| Coverage | classes, areas | classes, areas | pass (unchanged) |

**Why these senses matter**

- Basis · [deck area share](../../tables/entries/bridge-condition-share.md) — The question requires weighting by each deck's area.
- Coverage · [component condition rating](../../tables/entries/bridge-condition-share.md) — The inventory provides both the classification and weights needed for recalculation.
- Context · [mixture weight](../../tables/entries/stratification-aggregation.md) — Weights determine the contribution of each bridge to the network result.

**Initial reading** · Use the class entries and areas to compute the requested share. Ten percent describes the count basis.

**Change one input** · The county issues an area-weighted calculation using the same inventory and class assignments.

**Basis used for the result** · structures → deck area. All other check inputs stay fixed.

**Revised reading** · The revised calculation answers the area question. Preserve the earlier figure as a separate count statistic.

Trace `river-inventory-initial` (incomplete) → `river-inventory-revised` (complete).

## West lane

**Does the segment file support the requested joint description of ride and cracking?**

The file covers the westbound lane over the specified kilometer. An index derived from the longitudinal profile is present. The crack survey for that lane is absent.

| Competing reading | Initially | After the change |
|---|---|---|
| The two dimensions of the report are documented. | rejected | selected |
| The file describes ride alone. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | westbound segment | westbound segment | pass (unchanged) |
| Coverage | roughness | roughness, cracks | fail → pass |

**Why these senses matter**

- Basis · [segment aggregation](../../tables/entries/pavement-roughness.md) — The lane and length fix the spatial comparison.
- Coverage · [visible distress](../../tables/entries/pavement-roughness.md) — A crack claim needs a separate record of surface distress.
- Context · [asset condition](../../tables/entries/infrastructure-service.md) — Asset condition can have multiple independent dimensions.

**Initial reading** · The ride result is available, but the file leaves the crack description unsupported.

**Change one input** · The matching lane and date are found in a visual distress survey with an explicit crack classification.

**Components or scenarios documented** · roughness → roughness, cracks. All other check inputs stay fixed.

**Revised reading** · The file now supports reporting both observations together, each with its own method.

Trace `west-lane-initial` (incomplete) → `west-lane-revised` (complete).

## Twenty year road

**Are the two road plans ready for comparison over twenty years?**

Both summaries list initial and repeat work plus terminal condition. Each initially claims a twenty-year horizon and the same service requirement. The review checks documentary coverage only.

| Competing reading | Initially | After the change |
|---|---|---|
| The plans provide the requested horizon and treatment records. | selected | rejected |
| One forecast could end earlier than its heading implies. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | twenty years | twenty years | pass → fail |
| Coverage | initial, repeat, terminal | initial, repeat, terminal | pass (unchanged) |

**Why these senses matter**

- Basis · [analysis horizon](../../tables/entries/asset-life-cycle-plan.md) — The board fixes a common time horizon.
- Coverage · [treatment sequence](../../tables/entries/asset-life-cycle-plan.md) — Later interventions and remaining condition belong in the comparison.
- Context · [intervention lead time](../../tables/entries/maintenance-threshold.md) — Intervention timing affects how much service the plan can supply over the horizon.

**Initial reading** · The summaries appear to cover the required years and decision points. The assumptions still need evaluation.

**Change one input** · The second model's date axis shows that its terminal entry is for year fifteen. The twenty-year heading was copied.

**Basis used for the result** · twenty years → fifteen years. All other check inputs stay fixed.

**Revised reading** · Extend or reconcile the horizon before comparing twenty-year outcomes. The existing entries describe the shorter plan.

Trace `twenty-year-road-initial` (complete) → `twenty-year-road-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
