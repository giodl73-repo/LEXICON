# Does this account measure the intended output once?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `count-production-once`

**For whom** · An editor tracing a production total through linked workshops.

Draw the boundary of the activity, period and unit being measured. Match it to the proposed total. Identify the components, deductions or inputs needed to prevent double counting and check the supporting records.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Boundary | Boundary used | matches | Boundary of the claim | — |
| Components | Accounting evidence available | covers every item in | Evidence needed to reconcile | — |

**Where to stop** · These simplified ledgers omit adjustments outside their stated boundaries. A balanced account does not measure welfare, explain productivity or establish a cause of change.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Flour twice

**Does the bakery's worksheet support a contribution of fifty?**

The bakery records ninety in output and forty in flour used. The worksheet is for the bakery alone and deducts the flour once. There are no other inputs in the exercise.

| Competing reading | Initially | After the change |
|---|---|---|
| The fifty-unit result is supported. | selected | rejected |
| The worksheet may count the flour twice. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | bakery stage | bakery stage | pass (unchanged) |
| Components | output recorded, flour deducted once | output recorded, flour deducted once | pass → fail |

**Why these senses matter**

- Boundary · [producer boundary](../../tables/entries/value-added.md) — The proposed contribution concerns baking alone.
- Components · [input deduction](../../tables/entries/value-added.md) — Ninety less forty leaves fifty.
- Context · [production](../../tables/entries/market-competition-production-labor-capital-finance.md) — The baking stage transforms an intermediate product into bread.

**Initial reading** · The worksheet supports fifty for this stage.

**Change one input** · The formula audit shows the flour invoice was included again in a duplicate deduction.

**Accounting evidence available** · output recorded, flour deducted once → output recorded, flour deducted twice. All other check inputs stay fixed.

**Revised reading** · The worksheet understates the contribution. Remove the duplicate to recover fifty.

Trace `flour-twice-initial` (complete) → `flour-twice-revised` (incomplete).

## Twelve packs

**Can the print shop count twelve packs as intermediate use this week?**

There was no opening stock. The sheet shows twenty packs purchased and eight on hand at closing. The paper is a production input. The exercise requires a closing count and confirmation of production use.

| Competing reading | Initially | After the change |
|---|---|---|
| The ledger supports twelve packs used in production. | rejected | selected |
| A reduction in stock could include another use. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | current week | current week | pass (unchanged) |
| Components | closing count | closing count, production use | fail → pass |

**Why these senses matter**

- Boundary · [use period](../../tables/entries/intermediate-consumption.md) — The opening and closing observations refer to the same period.
- Components · [transformed input](../../tables/entries/intermediate-consumption.md) — A stock reduction alone leaves the destination of the paper open.
- Context · [production](../../tables/entries/market-competition-production-labor-capital-finance.md) — Only packs going into the firm's production qualify for this calculation.

**Initial reading** · The balance shows twelve packs leaving stock. Production use is unconfirmed.

**Change one input** · The shop supplies a press log showing all twelve packs used for the week's print run.

**Accounting evidence available** · closing count → closing count, production use. All other check inputs stay fixed.

**Revised reading** · Include twelve packs in current inputs. A monetary account would still need their valuation.

Trace `twelve-packs-initial` (incomplete) → `twelve-packs-revised` (complete).

## Imported wood

**Does the teaching account reconcile the domestic contribution to the table?**

The account has final expenditure of 100 and imported wood of 30, no taxes or other flows. The exercise asks for a domestic total. The calculation includes the purchase alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The expenditure calculation gives the domestic contribution. | rejected | selected |
| It includes production that occurred abroad. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | domestic economy | domestic economy | pass (unchanged) |
| Components | final purchase | final purchase, imports removed | fail → pass |

**Why these senses matter**

- Boundary · [domestic production boundary](../../tables/entries/gross-domestic-product.md) — The target excludes production abroad.
- Components · [gdp reconciliation](../../tables/entries/gross-domestic-product.md) — Imported wood remains in the purchase price.
- Context · [boundary](../../tables/entries/system-composition-dependency.md) — The production boundary determines which contribution belongs in the total.

**Initial reading** · The purchase alone overstates domestic production by thirty in this model.

**Change one input** · The revised expenditure line subtracts the imported wood once.

**Accounting evidence available** · final purchase → final purchase, imports removed. All other check inputs stay fixed.

**Revised reading** · The resulting seventy reconciles with the domestic contribution. This is a simplified account of one chain.

Trace `imported-wood-initial` (incomplete) → `imported-wood-revised` (complete).

## Two shifts

**Does the ratio of completed parts to hours cover the entire workshop?**

The shop made 240 parts during two shifts. The denominator lists forty hours for the morning crew. The evening crew contributed twenty more hours not yet entered.

| Competing reading | Initially | After the change |
|---|---|---|
| The calculation is workshop output per hour. | rejected | rejected |
| The denominator covers one shift only. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | morning shift | both shifts | fail → pass |
| Components | morning hours | morning hours, evening hours | fail (unchanged) |

**Why these senses matter**

- Boundary · [productivity scope](../../tables/entries/output-per-hour.md) — The denominator must cover the shifts producing the output.
- Components · [labor input hours](../../tables/entries/output-per-hour.md) — Twenty hours of labor are missing.
- Context · [unit rate](../../tables/entries/comparative-quantity.md) — The ratio measures parts per labor hour.

**Initial reading** · The apparent six parts per hour uses an incomplete denominator.

**Change one input** · The payroll heading is corrected to cover both shifts, but the evening hours have yet to be entered.

**Boundary used** · morning shift → both shifts. All other check inputs stay fixed.

**Revised reading** · The heading now matches. Add the missing hours to obtain 240 divided by sixty, or four per hour.

Trace `two-shifts-initial` (incomplete) → `two-shifts-revised` (incomplete).

## Thermal ledger

**Can a model sum the energy contributions of two nonoverlapping compartments?**

The teaching ledger specifies the whole vessel and requires two distinct subsystem contributions on one reference basis. It records only the left compartment's contribution.

| Competing reading | Initially | After the change |
|---|---|---|
| The ledger supports a whole-vessel sum. | rejected | selected |
| An unrecorded compartment may leave the sum incomplete. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | whole vessel | whole vessel | pass (unchanged) |
| Components | left contribution, common basis | left contribution, right contribution, common basis | fail → pass |

**Why these senses matter**

- Boundary · [thermodynamic boundary](../../tables/entries/thermodynamic-system-state-phase.md) — The chosen boundary contains both compartments.
- Components · [combination contract](../../tables/entries/decomposition-modes-combination-contracts.md) — The model permits addition of the two distinct contributions on a shared basis.
- Context · [producer boundary](../../tables/entries/value-added.md) — Changing the unit of account from a component to the whole changes what must be included.

**Initial reading** · The stated scope is right but the component list is incomplete.

**Change one input** · The right compartment's entry is restored and the model confirms there is no additional interaction term.

**Accounting evidence available** · left contribution, common basis → left contribution, right contribution, common basis. All other check inputs stay fixed.

**Revised reading** · The sum now satisfies the model's rule. This conclusion is specific to its stated decomposition.

Trace `thermal-ledger-initial` (incomplete) → `thermal-ledger-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
