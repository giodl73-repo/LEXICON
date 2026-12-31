# At which layer did the change occur?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-the-machine-step`

**For whom** · A teacher checking whether a diagram describes a signal, a written instruction or a running machine.

Locate the layer named by the proposed explanation. Trace a concrete input across its boundary and identify the transformation documented there.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Level | Layer observed | matches | Layer named in the explanation | — |
| Step | Transformations recorded | includes | Transformation needed | — |

**Where to stop** · Several layers can change at once. A trace from an abstract model leaves the host implementation open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the report group by the time of the observation?](#report-time)

## Level tie

**Did the converter merge two readings before storage?**

A trace at the converter shows readings 2.1 and 2.4. It rounds to whole levels and emits the same code for both.

| Competing reading | Initially | After the change |
|---|---|---|
| The converter merges these inputs by amplitude rounding. | selected | rejected |
| This trace cannot locate their merger at the converter. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | converter | converter | pass → fail |
| Step | round to whole levels, encode | round to whole levels | pass (unchanged) |

**Why these senses matter**

- Level · [amplitude bin](../../tables/entries/digital-representation.md) — The proposed loss occurs before a file is written.
- Step · [digital codeword](../../tables/entries/digital-representation.md) — Nearest-whole rounding sends both readings to 2.
- Context · [acquisition cadence](../../tables/entries/temporal-aggregation.md) — A fixed acquisition cadence says when each reading arrived.

**Initial reading** · The two amplitudes already coincide in the converter output.

**Change one input** · The trace label is corrected. The displayed values came from a rounded preview after storage.

**Layer observed** · converter → display. All other check inputs stay fixed.

**Revised reading** · The preview loses the distinction. The stored samples might still differ.

Trace `level-tie-initial` (complete) → `level-tie-revised` (incomplete).

## Source expansion

**Did this single spelling turn into two instructions on board A?**

A teaching manual lists a pseudo-operation called fetch. The example listing shows two emitted instructions. Its target header is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The listing establishes expansion for board A. | unresolved | selected |
| The example cannot establish expansion for board A. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | **unknown** | board A assembler | unresolved → pass |
| Step | resolve symbol, emit two instructions | emit two instructions | pass (unchanged) |

**Why these senses matter**

- Level · [assembler target](../../tables/entries/assembly-instruction.md) — The same spelling may be handled differently on another target.
- Step · [emitted instruction](../../tables/entries/assembly-instruction.md) — Both emitted operations point back to one source line.
- Context · [encoding](../../tables/entries/information-data-signal-noise.md) — An encoding depends on the convention used by its receiver.

**Initial reading** · Expansion is visible but its applicability to board A is unsettled.

**Change one input** · The retained build record identifies the listing as the board A assembler output.

**Layer observed** · **unknown** → board A assembler. All other check inputs stay fixed.

**Revised reading** · On this build the one source operation emits two instructions.

Trace `source-expansion-initial` (incomplete) → `source-expansion-revised` (complete).

## Guest sum

**Does this diagram show the required guest stack effect?**

The trace names a guest operand stack containing 4 and 5. Its proposed addition removes the top two entries and leaves the stack empty.

| Competing reading | Initially | After the change |
|---|---|---|
| The trace models the guest addition correctly. | rejected | selected |
| The guest result is missing from this trace. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | guest operands | guest operands | pass (unchanged) |
| Step | pop two | push nine | fail → pass |

**Why these senses matter**

- Level · [operand stack](../../tables/entries/virtual-machine-state.md) — The guest model fixes where the result belongs.
- Step · [stack effect](../../tables/entries/virtual-machine-state.md) — The proposed operation must leave its sum available to the next instruction.
- Context · [transition](../../tables/entries/state-event-transition-process-lifecycle.md) — A transition includes the state reached after its input event.

**Initial reading** · Consuming the operands alone loses the sum.

**Change one input** · The corrected last panel leaves 9 at the top.

**Transformations recorded** · pop two → pop two, push nine. All other check inputs stay fixed.

**Revised reading** · The abstract transition is complete. No physical stack layout follows.

Trace `guest-sum-initial` (incomplete) → `guest-sum-revised` (complete).

## Report time

**Did the report group by the time of the observation?**

The dashboard takes an hourly maximum. The column called time comes from the ingest service. Delayed readings can arrive in the next hour.

| Competing reading | Initially | After the change |
|---|---|---|
| The dashboard computes maxima by event hour. | rejected | selected |
| It groups observations on a different clock. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | ingest | event | fail → pass |
| Step | hourly maximum | hourly maximum | pass (unchanged) |

**Why these senses matter**

- Level · [event timestamp](../../tables/entries/timestamp-semantics.md) — Grouping must start from the moment the event occurred.
- Step · [temporal reducer](../../tables/entries/temporal-aggregation.md) — Taking the maximum is the specified operation within each bucket.
- Context · [sample instant](../../tables/entries/digital-representation.md) — Sampling instants and server receipts can lie on opposite sides of an hour boundary.

**Initial reading** · The chart can shift a late peak into the following hour.

**Change one input** · The column now reads the sensor event timestamp in the agreed time zone.

**Layer observed** · ingest → event. All other check inputs stay fixed.

**Revised reading** · The maximum is now attached to the observed hour even for late arrivals.

Trace `report-time-initial` (incomplete) → `report-time-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
