# Does the catalog account for this publication run?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `reconcile-the-run`

**For whom** · A librarian explaining a gap in a publication sequence.

Name the series or cycle and the convention used to count its parts. Check the designation against evidence of what was issued and held. Keep combined and unissued numbers visible.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Sequence | Sequence represented | matches | Sequence requested | — |
| Evidence | Evidence for the count | covers every item in | Evidence needed | — |

**Where to stop** · Sequence checks can expose a gap in the record. They do not recover a lost item or decide the significance of a title change by themselves.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the stockroom monitor monthly arrivals from the receipt log?](#deposit-cycles)

## Red banner

**Does the new banner establish a change under the library's title-page rule?**

The library checks title pages before and after a change. The same run has two new covers. Only the earlier title page has been inspected.

| Competing reading | Initially | After the change |
|---|---|---|
| The evidence meets the rule for documenting a change. | rejected | selected |
| The new title page still needs checking. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Sequence | same run | same run | pass (unchanged) |
| Evidence | earlier page, covers | earlier page, later page | fail → pass |

**Why these senses matter**

- Sequence · [serial identity](../../tables/entries/serial-title-change.md) — The claim concerns successive issues of the same bulletin.
- Evidence · [title source](../../tables/entries/serial-title-change.md) — The banner is a lead under this rule. The two pages govern the comparison.
- Context · [variant access point](../../tables/entries/name-authority-control.md) — Variant forms can remain useful for retrieval even if the main title stays fixed.

**Initial reading** · The later cover leaves the controlling title unknown.

**Change one input** · The new title page confirms the change in wording seen on the cover.

**Evidence for the count** · earlier page, covers → earlier page, covers, later page. All other check inputs stay fixed.

**Revised reading** · Record the wording change. The decision to open a separate record still depends on the library's change rule.

Trace `red-banner-initial` (incomplete) → `red-banner-revised` (complete).

## Double june

**Does one June issue account for numbers five and six?**

The publisher's first series combines five and six under one cover. The library holds that cover and an issue list identifying both positions. The inquiry concerns series one.

| Competing reading | Initially | After the change |
|---|---|---|
| The combined copy covers both requested numbers. | selected | rejected |
| The combined copy belongs to a different sequence. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Sequence | series one | series one | pass → fail |
| Evidence | cover, issue list | cover, issue list | pass (unchanged) |

**Why these senses matter**

- Sequence · [numbering run](../../tables/entries/serial-enumeration.md) — Issue numbers repeat after a restart.
- Evidence · [combined issue](../../tables/entries/serial-enumeration.md) — The printed range and the publication record must agree.
- Context · [publication installment](../../tables/entries/serialization.md) — An installment of a story can extend over several issue designations.

**Initial reading** · The single object accounts for both numbers in series one.

**Change one input** · A restored series line puts the paired cover and its issue list in series two.

**Sequence represented** · series one → series two. All other check inputs stay fixed.

**Revised reading** · The pair remains genuine. It cannot account for the gap in series one.

Trace `double-june-initial` (complete) → `double-june-revised` (incomplete).

## Atlas part

**Was the city atlas planned as a closed set?**

The city atlas appears in an annual series. A plan announces three parts and lists their territories. The heading identifying the planned work is torn off.

| Competing reading | Initially | After the change |
|---|---|---|
| The plan establishes a finite atlas. | unresolved | selected |
| It may refer to another publication. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Sequence | **unknown** | city atlas | unresolved → pass |
| Evidence | part count, territories | part count, territories | pass (unchanged) |

**Why these senses matter**

- Sequence · [multipart level](../../tables/entries/multipart-monograph.md) — The completion plan must apply to the atlas itself.
- Evidence · [completion plan](../../tables/entries/multipart-monograph.md) — The plan supplies a finite count and a scope.
- Context · [description target](../../tables/entries/metadata-scope.md) — Descriptions of a parent series may have different subjects from its component works.

**Initial reading** · Three parts would be finite. Their subject is still unconfirmed.

**Change one input** · An office copy restores the heading and identifies the city atlas.

**Sequence represented** · **unknown** → city atlas. All other check inputs stay fixed.

**Revised reading** · The plan identifies a three-part work within the annual series. Delivery of the last part remains open.

Trace `atlas-part-initial` (incomplete) → `atlas-part-revised` (complete).

## Deposit cycles

**Can the stockroom monitor monthly arrivals from the receipt log?**

The indicator calls for units arriving during June. One consignment covered two invoices. The log records June, invoice numbers and actual units received.

| Competing reading | Initially | After the change |
|---|---|---|
| The log supports a June count of arriving units. | selected | rejected |
| It confuses invoice totals with arriving stock. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Sequence | June units | June units | pass (unchanged) |
| Evidence | receipt dates, unit totals | receipt dates, unit totals | pass → fail |

**Why these senses matter**

- Sequence · [indicator](../../tables/entries/control-monitoring-response.md) — The monitoring indicator counts units in a stated period.
- Evidence · [flow](../../tables/entries/stock-flow-balance.md) — A flow counts units crossing the boundary even when one delivery has two labels.
- Context · [combined issue](../../tables/entries/serial-enumeration.md) — Several designations can refer to one physical arrival.

**Initial reading** · The log records the units and their arrival dates. Count the consignment once.

**Change one input** · A correction shows the totals column counts invoices. Numbers of received items were never entered.

**Evidence for the count** · receipt dates, unit totals → receipt dates, invoice totals. All other check inputs stay fixed.

**Revised reading** · The dates still fit. Invoice counts cannot recover the flow of physical units.

Trace `deposit-cycles-initial` (complete) → `deposit-cycles-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
