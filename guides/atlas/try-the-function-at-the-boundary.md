# Does the proposed rule survive a simple diagnostic input?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `try-the-function-at-the-boundary`

**For whom** · A modeler checking a mathematical claim before applying it across a range.

Check that all diagnostic inputs belong to the stated domain. Choose a necessary consequence of the claim and compare the calculated pattern with it. Distinguish a failed condition from a local pass.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Admitted | Inputs available under the model | covers every item in | Inputs needed for this test | — |
| Signature | Pattern computed from those inputs | matches | Necessary pattern for this claim | — |

**Where to stop** · A single violation can refute a universal claim. Passing a finite diagnostic leaves untested inputs open unless an argument covers them too.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the cost of replacing this basket double in real terms over the decade?](#replacement-basket)

## Midpoint cost

**Does this cost table pass the convex midpoint check?**

Production levels two, four and six are feasible. The corresponding costs are four, twenty-two and thirty-six.

| Competing reading | Initially | After the change |
|---|---|---|
| The table passes this necessary condition. | rejected | selected |
| The midpoint violates convexity. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Admitted | two, four, six | two, four, six | pass (unchanged) |
| Signature | above chord | on or below chord | fail → pass |

**Why these senses matter**

- Admitted · [convex domain](../../tables/entries/convex-function.md) — Both endpoints and their equally weighted mixture must be feasible.
- Signature · [convexity gap](../../tables/entries/convex-function.md) — The midpoint cost twenty-two exceeds the endpoint average twenty.
- Context · [weighted mean](../../tables/entries/statistical-summary-interval.md) — The same half weights define the midpoint and the benchmark cost.

**Initial reading** · The value above the chord rules out convexity on this interval.

**Change one input** · A corrected middle cost of eighteen falls below twenty.

**Pattern computed from those inputs** · above chord → on or below chord. All other check inputs stay fixed.

**Revised reading** · This midpoint now passes. Other mixtures remain to be checked.

Trace `midpoint-cost-initial` (incomplete) → `midpoint-cost-revised` (complete).

## Root return

**Does the proposed inverse return minus three correctly?**

The permitted inputs are nonpositive. Squaring minus three gives nine. The proposed inverse is the principal square root.

| Competing reading | Initially | After the change |
|---|---|---|
| The round trip restores the test input. | rejected | selected |
| The inverse selects the other branch. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Admitted | minus three, nine | minus three, nine | pass (unchanged) |
| Signature | opposite sign | same input | fail → pass |

**Why these senses matter**

- Admitted · [inverse domain](../../tables/entries/inverse-function-domain.md) — The forward input lies in the chosen domain and nine lies in its range.
- Signature · [roundtrip identity](../../tables/entries/inverse-function-domain.md) — A valid inverse must return minus three at nine.
- Context · [mathematical function](../../tables/entries/mathematical-relation-solving.md) — A function must choose one output for the specified input.

**Initial reading** · The principal root returns three and leaves the declared branch.

**Change one input** · The inverse is changed to the negative of the principal square root.

**Pattern computed from those inputs** · opposite sign → same input. All other check inputs stay fixed.

**Revised reading** · The round trip restores minus three. The nonpositive restriction explains the sign.

Trace `root-return-initial` (incomplete) → `root-return-revised` (complete).

## Annual count

**Do the three annual counts fit a constant growth factor?**

Counts at equal year ends are 100, 110 and 120. The report calls this ten percent growth in each interval.

| Competing reading | Initially | After the change |
|---|---|---|
| The ten-percent model fits both transitions. | rejected | selected |
| The second increase is smaller in percentage terms. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Admitted | first year, second year, third year | first year, second year, third year | pass (unchanged) |
| Signature | different ratios | both ratios 1.1 | fail → pass |

**Why these senses matter**

- Admitted · [growth step](../../tables/entries/exponential-change.md) — Two consecutive ratios require three equally spaced counts.
- Signature · [multiplicative factor](../../tables/entries/exponential-change.md) — Ten divided by 110 is less than ten divided by 100.
- Context · [relative change](../../tables/entries/comparative-quantity.md) — Relative change uses the starting value of each interval.

**Initial reading** · Equal additions produced unequal percentages.

**Change one input** · The last count is corrected to 121. The second increase becomes eleven on a base of 110.

**Pattern computed from those inputs** · different ratios → both ratios 1.1. All other check inputs stay fixed.

**Revised reading** · Both observed ratios now match. A long-term extrapolation still needs a reason.

Trace `annual-count-initial` (incomplete) → `annual-count-revised` (complete).

## Replacement basket

**Did the cost of replacing this basket double in real terms over the decade?**

The archive compares the same repair supplies ten years apart. An indexed worksheet gives a real cost ratio of two for the two bills. The bills and price index are archived separately.

| Competing reading | Initially | After the change |
|---|---|---|
| The worksheet ratio supports a doubling of real cost. | selected | rejected |
| The real cost has stayed level. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Admitted | same quantities, common index, two dates | same quantities, common index, two dates | pass (unchanged) |
| Signature | two | two | pass → fail |

**Why these senses matter**

- Admitted · [constant price basis](../../tables/entries/real-nominal-value.md) — The worksheet specifies common quantities, a price series covering the same two dates and a common reference year.
- Signature · [ratio](../../tables/entries/comparative-quantity.md) — The worksheet labels two as the ratio after deflation. Verify that label against the source bills.
- Context · [doubling interval](../../tables/entries/exponential-change.md) — A claim about doubling must identify the quantity that doubles and the elapsed interval.

**Initial reading** · The reported ratio supports a doubling under the stated definition. Check the underlying bills before using the result.

**Change one input** · The bills show 40 and 80 current credits and the price index doubled. The new bill therefore costs 40 old credits. The corrected ratio is one.

**Pattern computed from those inputs** · two → one. All other check inputs stay fixed.

**Revised reading** · The nominal price doubled while the real cost stayed level.

Trace `replacement-basket-initial` (complete) → `replacement-basket-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
