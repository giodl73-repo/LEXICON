# Which event does this date belong to?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `date-the-right-event`

**For whom** · A reader building a chronology from traces left at different times.

Name the event the evidence can date directly. Compare it with the event in the proposed caption. Then identify the link that would carry an ordering or date from one event to the other. Preserve bounds where the link gives only an order.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Event | Event named by the caption | matches | Event directly supported by the trace | — |
| Warrant | Supporting observations | covers every item in | Conditions required for this dating claim | — |

**Where to stop** · A material can be older than its use and a dated narrative can look backward. A precise date on the source cannot supply a missing association.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Cut bank

**Can a label say the fracture formed after both visible beds?**

The sketch shows a fracture crossing the lower bed. The upper contact was hidden behind scaffolding when the sketch was made. The label concerns the fracture's formation.

| Competing reading | Initially | After the change |
|---|---|---|
| The fracture cuts both beds and is younger than both. | unresolved | selected |
| It may end below the upper bed. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Event | fracture formation | fracture formation | pass (unchanged) |
| Warrant | lower cut | lower cut, upper cut | fail → pass |

**Why these senses matter**

- Event · [cross cutting event](../../tables/entries/geologic-relative-age.md) — The caption concerns the cutting event itself.
- Warrant · [relative age constraint](../../tables/entries/geologic-relative-age.md) — Each bed must show the relation used to order the fracture.
- Context · [relative chronology](../../tables/entries/contested-dating.md) — A relative sequence can be justified without a calendar year.

**Initial reading** · Only the relation to the lower bed is documented. Leave the upper bed's position in the sequence open.

**Change one input** · A photograph after scaffolding removal shows the same continuous fracture displacing both beds.

**Supporting observations** · lower cut → lower cut, upper cut. All other check inputs stay fixed.

**Revised reading** · The cross-cutting relationship supports the proposed order. It still supplies no duration between deposition and fracture.

Trace `cut-bank-initial` (incomplete) → `cut-bank-revised` (complete).

## Trimmed beam

**Can the exhibit date the new roof to the last surviving growth year?**

The matching pattern places the last surviving ring in 1812. The edge has been trimmed and there is no record of immediate use. The exhibit currently dates roof construction to 1812.

| Competing reading | Initially | After the change |
|---|---|---|
| The label states the event dated by the ring series. | rejected | not-applicable |
| The source dates wood growth and leaves the roof date open. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Event | roof construction | last preserved growth | fail → pass |
| Warrant | matching sequence, anchored chronology | matching sequence, anchored chronology | pass (unchanged) |

**Why these senses matter**

- Event · [outer ring preservation](../../tables/entries/tree-ring-crossdating.md) — The dated outer ring may precede cutting and use.
- Warrant · [crossdating alignment](../../tables/entries/tree-ring-crossdating.md) — The surviving growth pattern has a calendar anchor.
- Context · [surviving trace](../../tables/entries/historical-reconstruction.md) — The beam is a surviving trace with a history before its present use.

**Initial reading** · Revise the event description. The ring date alone cannot support the building date.

**Change one input** · The curator rewrites the label as last surviving growth in 1812.

**Event named by the caption** · roof construction → last preserved growth. All other check inputs stay fixed.

**Revised reading** · The wording fits the dating evidence. Leave the roof date open until a construction record or tighter context is found.

Trace `trimmed-beam-initial` (incomplete) → `trimmed-beam-revised` (complete).

## Two intervals

**Can the exhibition chart put the dated grain on a calendar axis?**

The laboratory report identifies a harvested grain sample and a conventional radiocarbon result with its uncertainty. The exhibition's rule requires the calibration reference and the reported calendar intervals before plotting the sample.

| Competing reading | Initially | After the change |
|---|---|---|
| The file already supplies a calendar placement. | rejected | selected |
| Only a conventional age is presently documented. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Event | grain formation | grain formation | pass (unchanged) |
| Warrant | laboratory result | laboratory result, calibration reference, calendar intervals | fail → pass |

**Why these senses matter**

- Event · [dated carbon event](../../tables/entries/radiocarbon-chronology.md) — The proposed point concerns the sampled material itself.
- Warrant · [calibrated calendar interval](../../tables/entries/radiocarbon-chronology.md) — The chart uses calendar years and cannot use the conventional age directly.
- Context · [recorded date](../../tables/entries/contested-dating.md) — The reported value must retain the scale in which it was issued.

**Initial reading** · Withhold the calendar placement. The sample report is identified, but the conversion is undocumented.

**Change one input** · A signed supplement names the curve and supplies two calibrated ranges with probabilities.

**Supporting observations** · laboratory result → laboratory result, calibration reference, calendar intervals. All other check inputs stay fixed.

**Revised reading** · Plot both ranges for the grain. No date for the abandonment of the site follows without further context.

Trace `two-intervals-initial` (incomplete) → `two-intervals-revised` (complete).

## Storm diary

**Does the dated passage establish that the diarist predicted the closure on Monday?**

Monday's storm entry contains a line about the next day's bridge closure. The archive initially describes the entire page as a Monday inscription and records no inserted lines.

| Competing reading | Initially | After the change |
|---|---|---|
| The dated line can count as a contemporary forecast. | selected | rejected |
| The line may have been supplied with hindsight. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Event | Monday inscription | Monday inscription | pass → fail |
| Warrant | dated original, continuous text | dated original, continuous text | pass (unchanged) |

**Why these senses matter**

- Event · [inscription occasion](../../tables/entries/diary-inscription.md) — The inference depends on the time the line was written.
- Warrant · [retrospective addition](../../tables/entries/diary-inscription.md) — The initial description treats the forecast as part of the original hand.
- Context · [discourse order](../../tables/entries/narrative-time.md) — The printed order can give later knowledge an earlier position.

**Initial reading** · The catalog description supports a contemporary reading subject to inspection of the original page.

**Change one input** · A dated note by the diarist establishes that the whole Monday account was entered on Friday from memory.

**Event directly supported by the trace** · Monday inscription → Friday inscription. All other check inputs stay fixed.

**Revised reading** · The passage can still narrate Monday. The surviving line cannot establish a forecast written before the closure.

Trace `storm-diary-initial` (complete) → `storm-diary-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
