# Does this record describe the display that visitors saw?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `check-the-display-record`

**For whom** · A collections editor preparing the illustrated history of an exhibition.

Match the physical arrangement to the one in the claim. Look for the evidence that connects a design, observation or decision to that arrangement at the relevant time. An attractive proposal and a finished installation can leave very similar drawings.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Configuration | Arrangement represented in the file | matches | Arrangement named in the claim | — |
| Trace | Evidence preserved for the arrangement | covers every item in | Evidence required for this report | — |

**Where to stop** · These examples test the reach of exhibition records. They cannot establish that a design is suitable for an object, diagnose damage or prescribe conservation work.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the editor place the recorded change at the edge of the painting after the frame adjustment?](#frame-edge)
- [Was an inspection flag raised for this gallery recorder after its check result departed from the control range?](#service-flag)

## Cabinet six

**Does the chart document conditions inside cabinet six while it was shut on opening day?**

The installation log shows cabinet six shut for the opening. A chart is dated to that day and names the gallery. Its sensor key is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The chart records the interior of cabinet six. | unresolved | selected |
| The chart records the surrounding gallery. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Configuration | cabinet six shut | cabinet six shut | pass (unchanged) |
| Trace | **unknown** | opening day, interior sensor | unresolved → pass |

**Why these senses matter**

- Configuration · [case state](../../tables/entries/exhibit-enclosure.md) — The installation log identifies the required configuration.
- Trace · [interior monitor](../../tables/entries/exhibit-enclosure.md) — The date survives. The sensor's location is unknown.
- Context · [air change basis](../../tables/entries/air-leakage-ventilation.md) — The volume to which a measurement refers has to be specified.

**Initial reading** · The chart could describe either space. The photograph of the shut door cannot locate the recorder.

**Change one input** · A recorder inventory matches the chart number to the sensor inside cabinet six for that day.

**Evidence preserved for the arrangement** · **unknown** → opening day, interior sensor. All other check inputs stay fixed.

**Revised reading** · The chart can now be cited for the interior during this period. That establishes no long-term relation to the room.

Trace `cabinet-six-initial` (incomplete) → `cabinet-six-revised` (complete).

## Hidden cradle

**Did the book rest on the two-part cradle shown in the design?**

The design shows a two-part cradle. A dated image of the installed support shows a one-piece cradle under the same book. A side view identifies the contact areas.

| Competing reading | Initially | After the change |
|---|---|---|
| The proposed two-part arrangement was installed. | rejected | selected |
| The installation used a different cradle. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Configuration | one-piece cradle | two-part cradle | fail → pass |
| Trace | installation date, side view, object link | installation date, side view, object link | pass (unchanged) |

**Why these senses matter**

- Configuration · [mount version](../../tables/entries/exhibit-mount.md) — The installed version has to match the proposal.
- Trace · [mount witness](../../tables/entries/exhibit-mount.md) — The file links the views to this book and installation.
- Context · [display apparatus](../../tables/entries/installation-display.md) — A display component may be almost invisible to the visitor.

**Initial reading** · The documentation is sufficient to distinguish the installation from the proposal.

**Change one input** · A second angle reveals a joint concealed in the original image. The installation register confirms the two-part design was used.

**Arrangement represented in the file** · one-piece cradle → two-part cradle. All other check inputs stay fixed.

**Revised reading** · The design and installed arrangement now agree. No judgment about future use follows.

Trace `hidden-cradle-initial` (incomplete) → `hidden-cradle-revised` (complete).

## Frame edge

**Can the editor place the recorded change at the edge of the painting after the frame adjustment?**

Two comparable views show a new edge mark at the same corner of panel F. A record confirms an adjustment but omits its date. The editor needs a documented order of events.

| Competing reading | Initially | After the change |
|---|---|---|
| The sequence places the recorded change after the adjustment. | rejected | selected |
| The file leaves their order open. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Configuration | panel F corner | panel F corner | pass (unchanged) |
| Trace | views dated, adjustment recorded | views dated, adjustment recorded, clear intervening view | fail → pass |

**Why these senses matter**

- Configuration · [observed condition change](../../tables/entries/painting-condition-report.md) — The comparison concerns the same physical feature across the two views.
- Trace · [intervention record](../../tables/entries/conservation-restoration.md) — A view without the mark after the adjustment would separate the two events.
- Context · [mount witness](../../tables/entries/exhibit-mount.md) — A record of the installation helps place observations without settling their cause.

**Initial reading** · The change is documented, but an undated adjustment cannot be placed relative to it from this evidence.

**Change one input** · An attachment identifies the adjustment date and a clear view of the unmarked corner afterward, before the first image showing the mark.

**Evidence preserved for the arrangement** · views dated, adjustment recorded → views dated, adjustment recorded, clear intervening view. All other check inputs stay fixed.

**Revised reading** · The documented appearance of the mark follows the adjustment. This sequence cannot establish what caused it.

Trace `frame-edge-initial` (incomplete) → `frame-edge-revised` (complete).

## Service flag

**Was an inspection flag raised for this gallery recorder after its check result departed from the control range?**

A log records the departure for recorder R and includes a dated flag for that same recorder. The maintenance rule links this result to an inspection request. The log shows the flag immediately after the result.

| Competing reading | Initially | After the change |
|---|---|---|
| The log documents the inspection flag for R. | selected | rejected |
| The later flag belongs to a different instrument. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Configuration | recorder R | recorder R | pass → fail |
| Trace | check result, rule link, later flag | check result, rule link, later flag | pass (unchanged) |

**Why these senses matter**

- Configuration · [control departure](../../tables/entries/check-standard.md) — The departure and request must refer to the same recorder.
- Trace · [maintenance trigger](../../tables/entries/maintenance-threshold.md) — A trigger condition and the record that someone acted on it serve different roles.
- Context · [interior monitor](../../tables/entries/exhibit-enclosure.md) — The identity and location of a recorder have to be matched to a chart.

**Initial reading** · The flag for R is documented. The record does not yet establish that an inspection took place.

**Change one input** · A register correction assigns the flag to S. The departure for R and the sequence of entries remain documented.

**Arrangement represented in the file** · recorder R → recorder S. All other check inputs stay fixed.

**Revised reading** · The rule still applies to R, but this flag cannot document a request for that recorder.

Trace `service-flag-initial` (complete) → `service-flag-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
