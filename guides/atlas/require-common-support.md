# Where can both sides of the comparison be observed?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `require-common-support`

**For whom** · A reviewer comparing methods or populations across several groups.

Write down the groups or combinations named in the claim. Make a separate inventory of usable observations for each side. A direct comparison is available only where both inventories reach the required groups.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| First | Groups with usable evidence on the first side | covers every item in | Groups required of the first side | — |
| Second | Groups with usable evidence on the second side | covers every item in | Groups required of the second side | — |

**Where to stop** · Coverage of a cell says little about precision or exchangeability. Where an inventory is blank, an estimate would rely on a new assumption or a narrower claim.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Press shifts

**Can a paper mill compare the two finishes within each shift?**

The mill blocks on shift. Finish A has results at dawn and dusk. Finish B has a dawn result and an illegible dusk slip. The review requires both shifts.

| Competing reading | Initially | After the change |
|---|---|---|
| Both shift contrasts are ready. | rejected | selected |
| Only the dawn contrast has a readable pair. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| First | dawn, dusk | dawn, dusk | pass (unchanged) |
| Second | dawn | dawn, dusk | fail → pass |

**Why these senses matter**

- First · [block membership](../../tables/entries/blocked-experiment.md) — The A register identifies both planned blocks.
- Second · [complete block](../../tables/entries/blocked-experiment.md) — A legible B result is still needed in each block.
- Context · [random allocation sequence](../../tables/entries/random-allocation.md) — The draw schedule records which finish should have run without supplying its result.

**Initial reading** · The dawn contrast can be reported. An allocation card cannot supply the missing dusk measurement.

**Change one input** · The shift supervisor recovers the duplicate dusk result for finish B with the correct run number.

**Groups with usable evidence on the second side** · dawn → dawn, dusk. All other check inputs stay fixed.

**Revised reading** · The mill can compute both within-shift differences and inspect whether their directions agree.

Trace `press-shifts-initial` (incomplete) → `press-shifts-revised` (complete).

## Two surfaces

**Can the team calculate an additive interaction between polish and coating?**

The uncoated readings are 10 on matte and 20 on polished panels. Coated panels read 12 and 27. The report compares changes in gloss units.

| Competing reading | Initially | After the change |
|---|---|---|
| The four cell readings support a difference of differences. | selected | rejected |
| A single background may be missing from one side. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| First | matte, polished | matte, polished | pass → fail |
| Second | matte, polished | matte, polished | pass (unchanged) |

**Why these senses matter**

- First · [factor combination](../../tables/entries/factor-interaction.md) — Both uncoated backgrounds supply a baseline.
- Second · [simple effect](../../tables/entries/factor-interaction.md) — The coated readings complete the two simple contrasts.
- Context · [stratum contrast](../../tables/entries/stratification-aggregation.md) — The two surface-specific differences are the ingredients for the interaction.

**Initial reading** · The additive contrasts are 2 and 7, giving a difference of 5 gloss units. Four readings alone say little about sampling variability.

**Change one input** · The label for the uncoated polished panel proves to belong to another trial and that cell is withdrawn.

**Groups with usable evidence on the first side** · matte, polished → matte. All other check inputs stay fixed.

**Revised reading** · Only the matte contrast remains. The original interaction calculation loses one of its baselines.

Trace `two-surfaces-initial` (complete) → `two-surfaces-revised` (incomplete).

## Coastal shops

**Can direct group calibration represent both trading zones in this file?**

The survey requires a returned form and a population control for each zone. The control sheet lists inland and coast. Respondents are tagged inland only.

| Competing reading | Initially | After the change |
|---|---|---|
| Both calibration groups have direct support. | rejected | selected |
| A coastal control has nobody to carry its weight. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| First | inland | inland, coast | fail → pass |
| Second | inland, coast | inland, coast | pass (unchanged) |

**Why these senses matter**

- First · [weight support](../../tables/entries/survey-weighting.md) — Only a returned form can carry positive response weight in its own group.
- Second · [calibration margin](../../tables/entries/survey-weighting.md) — The published controls distinguish the two zones.
- Context · [weighted mean](../../tables/entries/statistical-summary-interval.md) — Weights multiply existing observations. They do not reveal the missing shop outcomes.

**Initial reading** · The coastal total exists but the coastal respondent group is empty.

**Change one input** · A late return from one eligible coastal shop is added to the working file.

**Groups with usable evidence on the first side** · inland → inland, coast. All other check inputs stay fixed.

**Revised reading** · Both groups now have a contributing unit and a control. Report the dependence of the coastal estimate on a single shop.

Trace `coastal-shops-initial` (incomplete) → `coastal-shops-revised` (complete).

## Donor pool

**Can an exact-match donor rule fill the two missing freight returns?**

One missing item belongs to a small carrier and one to a large carrier. The recipient records passed review. The file lists possible donors but their eligibility marks have not been recovered.

| Competing reading | Initially | After the change |
|---|---|---|
| The exact rule can serve both size groups. | unresolved | rejected |
| One recipient group may have no eligible donor. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| First | small, large | small, large | pass (unchanged) |
| Second | **unknown** | small, large | unresolved → fail |

**Why these senses matter**

- First · [imputation recipient](../../tables/entries/survey-imputation.md) — Both recipient categories require a replacement.
- Second · [donor eligibility](../../tables/entries/survey-imputation.md) — The pool must supply observed values from eligible carriers at each size.
- Context · [data derivation](../../tables/entries/dataset-documentation.md) — Any transferred item needs a record of its derivation.

**Initial reading** · Request the donor flags before promising both fills.

**Change one input** · The audit confirms two large carriers as donors and excludes the small carrier because its own figure was imputed.

**Groups with usable evidence on the second side** · **unknown** → large. All other check inputs stay fixed.

**Revised reading** · Only the large recipient has direct donor support. Record the small-group gap before considering a revised procedure.

Trace `donor-pool-initial` (incomplete) → `donor-pool-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
