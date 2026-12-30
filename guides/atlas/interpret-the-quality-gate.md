# Which quality decision does the factory record support?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `interpret-the-quality-gate`

**For whom** · A production reviewer deciding how much a passing result says about a process or lot.

Identify whether the evidence concerns process variation, units at a particular pass or a sample from a shipment. Match the required rule to that population and check what it leaves unobserved.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Population | Production population or stage measured | matches | Population named by the decision | — |
| Rule | Calculation and controls recorded | covers every item in | Required parts of the stated rule | — |

**Where to stop** · A sampled pass leaves some chance of accepting a poor lot. Process indices and yield fractions also answer different questions about future production.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the store promise coverage for all reserved demand before replenishment?](#order-release)

## Offset run

**Does the report evaluate centering for this stable run?**

The sheet uses a stable run and both customer limits. It reports specification width divided by six standard deviations and calls that the centered capability check.

| Competing reading | Initially | After the change |
|---|---|---|
| The sheet supplies the requested Cpk calculation. | rejected | selected |
| It reports only the potential width ratio. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Population | stable production run | stable production run | pass (unchanged) |
| Rule | spread, limits | spread, limits, nearer mean gap | fail → pass |

**Why these senses matter**

- Population · [process baseline](../../tables/entries/process-capability.md) — A current stable run is the agreed comparison base.
- Rule · [capability centering](../../tables/entries/process-capability.md) — Cpk also requires the smaller distance from the process mean to a limit.
- Context · [tolerance width](../../tables/entries/dimensional-tolerance.md) — The total tolerance width does not locate the process mean inside it.

**Initial reading** · The calculation supplies Cp but misses the centering term.

**Change one input** · The analyst adds the smaller mean-to-limit gap divided by three standard deviations.

**Calculation and controls recorded** · spread, limits → spread, limits, nearer mean gap. All other check inputs stay fixed.

**Revised reading** · The report now includes Cpk and exposes the difference from the width ratio.

Trace `offset-run-initial` (incomplete) → `offset-run-revised` (complete).

## Label pass

**Does the packing score report first-pass yield?**

The line enters 100 individually marked boxes. Ten need replacement labels. The dashboard counts all 100 as successes after repair while using the original entrants as its denominator.

| Competing reading | Initially | After the change |
|---|---|---|
| The ratio reports first-pass yield. | rejected | selected |
| The numerator includes later recoveries. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Population | first entries | first entries | pass (unchanged) |
| Rule | identified units, final successes | identified units, immediate successes | fail → pass |

**Why these senses matter**

- Population · [stage intake](../../tables/entries/first-pass-yield.md) — Each original box should enter the denominator once.
- Rule · [clean pass](../../tables/entries/first-pass-yield.md) — A first-pass score excludes every item that needed a second attempt.
- Context · [process instance](../../tables/entries/process-conformance.md) — Linking visits to one process instance stops a repair from looking like a new unit.

**Initial reading** · The denominator is right but the numerator is final yield.

**Change one input** · The report now counts only the 90 boxes that passed without relabeling.

**Calculation and controls recorded** · identified units, final successes → identified units, immediate successes. All other check inputs stay fixed.

**Revised reading** · Ninety divided by 100 gives the first-pass result.

Trace `label-pass-initial` (incomplete) → `label-pass-revised` (complete).

## Sample fifty

**Does the record authorize acceptance under the stated sample plan?**

The lot is identified. One nonconforming unit was reported against a maximum of one. The plan requires a random sample of fifty. The selection sheet is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The record meets the sample plan. | unresolved | selected |
| The selection departed from the plan. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Population | identified lot | identified lot | pass (unchanged) |
| Rule | **unknown** | random fifty, at most one | unresolved → pass |

**Why these senses matter**

- Population · [inspection lot](../../tables/entries/acceptance-sampling.md) — The decision applies to this specific shipment.
- Rule · [acceptance number](../../tables/entries/acceptance-sampling.md) — The acceptance number cannot stand alone without the required sample design.
- Context · [inspection sample](../../tables/entries/produce-lot-grade.md) — The grade report describes inspected pieces, leaving their selection to be verified separately.

**Initial reading** · The observed count is low enough. Selection remains unresolved.

**Change one input** · The selection sheet documents fifty random units from this lot and confirms the single failure.

**Calculation and controls recorded** · **unknown** → random fifty, at most one. All other check inputs stay fixed.

**Revised reading** · The lot passes the stated sampling rule with residual uncertainty about uninspected units.

Trace `sample-fifty-initial` (incomplete) → `sample-fifty-revised` (complete).

## Order release

**Can the store promise coverage for all reserved demand before replenishment?**

The ledger covers the same interval as the next delivery. It lists current requests and the units already reserved against them. The comparison ignores existing reservations when calculating available stock for new orders.

| Competing reading | Initially | After the change |
|---|---|---|
| The report establishes that every additional request can be covered. | rejected | selected |
| It counts reserved units as available twice. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Population | replenishment interval | replenishment interval | pass (unchanged) |
| Rule | on hand, new requests | on hand, new requests, reserved stock deducted | fail → pass |

**Why these senses matter**

- Population · [lead time demand](../../tables/entries/lead-time-buffer.md) — The demand and stock commitments must refer to the same lead-time window.
- Rule · [reservation](../../tables/entries/operational-resource-capacity-demand.md) — A reserved unit cannot also cover a new request without release or replacement.
- Context · [stage intake](../../tables/entries/first-pass-yield.md) — Counting an item once at entry prevents a repeat appearance from inflating supply.

**Initial reading** · The calculation overstates free stock because earlier commitments are missing.

**Change one input** · The revised comparison deducts reservations first and still shows enough free units for all new requests.

**Calculation and controls recorded** · on hand, new requests → on hand, new requests, reserved stock deducted. All other check inputs stay fixed.

**Revised reading** · Coverage is supported for these recorded requests and this lead-time assumption.

Trace `order-release-initial` (incomplete) → `order-release-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
