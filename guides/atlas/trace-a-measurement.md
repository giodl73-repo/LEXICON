# Can this reading inherit the reference value?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-a-measurement`

**For whom** · A reviewer deciding whether a result can be compared with a named reference.

Start with the specific reading and work back through its records. Identify the reference actually used and list the links the comparison requires. A familiar instrument name cannot supply a missing link.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Anchor | Reference identified by the record | matches | Reference required for this comparison | — |
| Path | Evidence recovered for this result | covers every item in | Records required by the review | — |

**Where to stop** · A complete record supports the stated comparison only within the documented conditions. It cannot guarantee that a result meets a separate tolerance.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Balance log

**Can the depot tie the parcel mass to its national mass reference?**

A May ticket identifies balance B. The depot has the May comparison for B and the record for the national reference. Its index lacks the certificate for the intervening working weight.

| Competing reading | Initially | After the change |
|---|---|---|
| The depot can already demonstrate the full chain. | rejected | selected |
| One comparison between standards still needs a record. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | mass reference R | mass reference R | pass (unchanged) |
| Path | ticket, B comparison, reference record | ticket, B comparison, working weight certificate, reference record | fail → pass |

**Why these senses matter**

- Anchor · [traceability endpoint](../../tables/entries/metrological-traceability.md) — The audit specifies R as the endpoint for this parcel.
- Path · [working standard link](../../tables/entries/metrological-traceability.md) — The weight used on B must itself be linked to R.
- Context · [metrological calibration](../../tables/entries/measurement-quality.md) — The balance comparison records the local relation between load and indication.

**Initial reading** · Report the reading with the gap. The index supplies no documented route from the working weight to R.

**Change one input** · The missing certificate identifies the same working weight, connects it to R and records its uncertainty for May.

**Evidence recovered for this result** · ticket, B comparison, reference record → ticket, B comparison, working weight certificate, reference record. All other check inputs stay fixed.

**Revised reading** · The documented chain now reaches R. The depot still needs to compare the combined uncertainty with its billing tolerance.

Trace `balance-log-initial` (incomplete) → `balance-log-revised` (complete).

## Glass lot

**Can the museum use the certified refractive index for this glass tile?**

The seal says lot H. The certificate covers refractive index at the working wavelength and includes the uncertainty and storage record. The receiving clerk entered lot K in the accession book.

| Competing reading | Initially | After the change |
|---|---|---|
| The file supports assigning the certified value to the tile. | rejected | selected |
| An unresolved lot identity prevents that assignment. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | lot K | lot H | fail → pass |
| Path | index statement, uncertainty, storage | index statement, uncertainty, storage | pass (unchanged) |

**Why these senses matter**

- Anchor · [reference material identity](../../tables/entries/reference-material.md) — The accession book must identify the lot described by the seal and certificate.
- Path · [certified property](../../tables/entries/reference-material.md) — The stated index and its conditions already appear together.
- Context · [measurement accuracy](../../tables/entries/measurement-quality.md) — Certifying a reference value leaves the accuracy of a later instrument reading to be evaluated.

**Initial reading** · Resolve the disagreement before using the certified number. The optical specification alone cannot identify the specimen.

**Change one input** · A photograph of the original receiving slip confirms H and the registrar corrects the transcription.

**Reference identified by the record** · lot K → lot H. All other check inputs stay fixed.

**Revised reading** · The lot and property now match. Carry the certificate's wavelength and uncertainty into the comparison.

Trace `glass-lot-initial` (incomplete) → `glass-lot-revised` (complete).

## Replacement block

**Does the long chart still describe one check block after the bench move?**

The file names block S throughout. A move log, a morning test and a signed evening test accompany the transition. A technician remembers opening a spare.

| Competing reading | Initially | After the change |
|---|---|---|
| The chart follows a single artifact. | selected | rejected |
| A substitution could explain the break in the chart. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | block S | block S | pass → fail |
| Path | move log, morning test, evening test | move log, morning test, evening test | pass (unchanged) |

**Why these senses matter**

- Anchor · [check artifact](../../tables/entries/check-standard.md) — The claim requires the same physical item on each side of the move.
- Path · [artifact substitution](../../tables/entries/check-standard.md) — The transition records bracket the move even if they disagree about identity.
- Context · [condition trend](../../tables/entries/maintenance-threshold.md) — A trend across a change of item needs a defensible connection between the two series.

**Initial reading** · The file supports continuity of S subject to the technician's concern. Check the etched serial in the evening photograph.

**Change one input** · The photograph shows the evening check was made with block T and the register is corrected.

**Reference identified by the record** · block S → block T. All other check inputs stay fixed.

**Revised reading** · Split the chart at the substitution. A difference between blocks remains a possible source of the jump until an overlap comparison is available.

Trace `replacement-block-initial` (complete) → `replacement-block-revised` (incomplete).

## Shared scale

**Does the stated budget account for every component the length review requested?**

The review concerns corrected length at room temperature. Its checklist asks for repeat scatter, scale correction and thermal allowance. The summary shows repeat scatter and points to a component list that the reviewer cannot open.

| Competing reading | Initially | After the change |
|---|---|---|
| The repeated readings suffice for the requested budget. | rejected | rejected |
| The full budget may omit a source held fixed across repeats. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | corrected length | corrected length | pass (unchanged) |
| Path | **unknown** | repeat scatter, scale correction, thermal allowance | unresolved → fail |

**Why these senses matter**

- Anchor · [budget measurand](../../tables/entries/uncertainty-budget.md) — Both records concern the same corrected quantity.
- Path · [type b evaluation](../../tables/entries/uncertainty-budget.md) — The shared scale and temperature assumptions call for evidence beyond repeated readings.
- Context · [measurement uncertainty](../../tables/entries/probability-risk-uncertainty.md) — The result needs a dispersion statement for the quantity attributed to this object.

**Initial reading** · The series establishes scatter. Inspect the inaccessible list before judging the scope of the budget.

**Change one input** · The recovered list includes scatter and the calibration correction. It has no thermal allowance.

**Evidence recovered for this result** · **unknown** → repeat scatter, scale correction. All other check inputs stay fixed.

**Revised reading** · The certificate closes one gap. Keep the budget incomplete until a defensible thermal allowance or justification for omitting it appears.

Trace `shared-scale-initial` (incomplete) → `shared-scale-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
