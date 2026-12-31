# Did the summary keep the original assertion?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `preserve-the-assertion`

**For whom** · An editor carrying observations from a source into a report.

Identify exactly what the statement is about. Then list the qualifications the source requires, including who made the observation, which time it describes and how wide the claim is. Compare the draft with that inventory.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Subject | Referent in the summary | matches | Referent in the source | — |
| Qualifiers | Qualifications preserved | covers every item in | Qualifications the source requires | — |

**Where to stop** · Matching labels tests the recorded interpretation. An ambiguous sentence may need clarification from its author before either reading can be selected.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Double depth

**Can the lake bulletin reproduce the surface reading with its present label?**

The source identifies station M at noon and distinguishes surface and bottom temperatures. The bulletin prints the surface value as station M at noon. The editor requires a label that selects one source row.

| Competing reading | Initially | After the change |
|---|---|---|
| The label uniquely identifies the reading. | rejected | selected |
| The label could refer to either depth. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Subject | station M | station M | pass (unchanged) |
| Qualifiers | noon | noon, surface | fail → pass |

**Why these senses matter**

- Subject · [row grain](../../tables/entries/observation-grain.md) — Both readings share the station.
- Qualifiers · [compound observation key](../../tables/entries/observation-grain.md) — The stated time leaves two levels until depth is supplied.
- Context · [description target](../../tables/entries/metadata-scope.md) — The description concerns a reading at one level in the water column.

**Initial reading** · The number may have been copied accurately. Its label still fails to identify the row.

**Change one input** · The editor adds surface to the noon label.

**Qualifications preserved** · noon → noon, surface. All other check inputs stay fixed.

**Revised reading** · Station, time and depth select the intended row in this table. Preserve the variable as well if more measures are combined later.

Trace `double-depth-initial` (incomplete) → `double-depth-revised` (complete).

## Delayed packet

**Does the summary give the sensor event time?**

The bulletin labels 14:10 UTC on 6 May as the event. A field glossary identifies the timestamp as event time. The source and summary both specify UTC and the date.

| Competing reading | Initially | After the change |
|---|---|---|
| The time belongs to the observation. | selected | rejected |
| The time might instead refer to server receipt. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Subject | observation | observation | pass → fail |
| Qualifiers | UTC, 6 May | UTC, 6 May | pass (unchanged) |

**Why these senses matter**

- Subject · [event timestamp](../../tables/entries/timestamp-semantics.md) — The downstream label describes the event at the sensor.
- Qualifiers · [utc offset](../../tables/entries/timestamp-semantics.md) — An explicit date and time standard keep the instant interpretable.
- Context · [time instant](../../tables/entries/temporal-organization.md) — An instant can label different steps in the record's history.

**Initial reading** · The current glossary supports the bulletin label. Check which version of the exporter produced this row.

**Change one input** · The correct version of the glossary identifies this column as arrival at the server.

**Referent in the source** · observation → server receipt. All other check inputs stay fixed.

**Revised reading** · The bulletin assigns receipt to the wrong event. Recover the device field before stating when the sensor took the reading.

Trace `delayed-packet-initial` (complete) → `delayed-packet-revised` (incomplete).

## Ranger message

**Can the field note be attributed to the caller as an eyewitness?**

The caller clearly marks the ridge closure as something the ranger reported. The desk summary says the caller observed it. Both accounts refer to the ridge gate.

| Competing reading | Initially | After the change |
|---|---|---|
| The summary preserves the reported basis. | rejected | selected |
| The summary upgrades a relay into direct testimony. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Subject | ridge gate | ridge gate | pass (unchanged) |
| Qualifiers | caller attribution | caller attribution, ranger report | fail → pass |

**Why these senses matter**

- Subject · [evidential source](../../tables/entries/evidential-marking.md) — The event under discussion stays fixed.
- Qualifiers · [reported evidential](../../tables/entries/evidential-marking.md) — The source chain includes a report from the ranger.
- Context · [paraphrase](../../tables/entries/translation-paraphrase-equivalence-adaptation-transcreation.md) — A paraphrase can preserve the event while altering the speaker's basis for knowing it.

**Initial reading** · The eyewitness wording goes beyond the caller's statement. Keep the two speakers distinct.

**Change one input** · The revision reads that the caller relayed the ranger's report of a closure.

**Qualifications preserved** · caller attribution → caller attribution, ranger report. All other check inputs stay fixed.

**Revised reading** · The revision preserves the information route. It leaves the ranger's own access to the event open.

Trace `ranger-message-initial` (incomplete) → `ranger-message-revised` (complete).

## Not every gauge

**Does the headline preserve the auditor's claim about all gauges?**

The report says that universal success is false for the west wing. The headline says that every gauge failed. The reporter's list of possible outcomes excludes a mixture.

| Competing reading | Initially | After the change |
|---|---|---|
| The headline has the same force as the report. | rejected | rejected |
| The headline rules out an outcome the report allows. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Subject | west wing gauges | west wing gauges | pass → fail |
| Qualifiers | all fail | all fail, mixed | fail (unchanged) |

**Why these senses matter**

- Subject · [quantifier domain](../../tables/entries/quantifier-scope.md) — Both statements cover the same equipment.
- Qualifiers · [scope countermodel](../../tables/entries/quantifier-scope.md) — A mixture is a counterexample to equivalence under the binary scoring rule.
- Context · [interpretation act](../../tables/entries/meaning-reference-interpretation-use.md) — The construction determines what the report denies.

**Initial reading** · The headline strengthens the claim. A single passing gauge alongside a failure exposes the difference.

**Change one input** · The publisher expands the headline to cover every gauge in the building.

**Referent in the summary** · west wing gauges → all building gauges. All other check inputs stay fixed.

**Revised reading** · The negative is still too strong and the domain has widened. Correct both before publication.

Trace `not-every-gauge-initial` (incomplete) → `not-every-gauge-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
