# How far does a visual clue carry the identification?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-emblem`

**For whom** · A museum writer preparing a short label for an unfamiliar audience.

Identify the convention that supplies the proposed meaning. Compare the clues in the object with those needed to distinguish a rival. Allow different audiences to recognize different subjects.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Setting | Setting of the comparison | matches | Setting needed for the reading | — |
| Clues | Clues present | includes | Feature that separates the readings | — |

**Where to stop** · The comparison tests an interpretation within its stated setting. A viewer may bring another tradition or miss the reference entirely.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the word bank in a shipping note mean the river edge?](#bank-mark)

## Silver heron

**Does the bird name the ferry legend?**

Two tales in a town's painted cycle share a silver heron. A dated key for that cycle gives a double oar only to the ferry story. The sketch records a bird and reeds.

| Competing reading | Initially | After the change |
|---|---|---|
| The ferry story is distinguishable. | rejected | selected |
| Both stories fit the surviving clues. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Setting | town cycle | town cycle | pass (unchanged) |
| Clues | heron, reeds | double oar | fail → pass |

**Why these senses matter**

- Setting · [reference tradition](../../tables/entries/iconographic-identification.md) — The guide belongs to these panels.
- Clues · [subject diagnostic](../../tables/entries/iconographic-identification.md) — The bird occurs in both scenes. The oar separates them.
- Context · [motif](../../tables/entries/pattern-regularity-motif-template-pattern-formation.md) — A motif can recur even when the subject changes.

**Initial reading** · The heron supports both candidates. Keep the title general.

**Change one input** · A wider photograph includes the paired blades of a double oar.

**Clues present** · heron, reeds → heron, reeds, double oar. All other check inputs stay fixed.

**Revised reading** · Within the town cycle the oar supports the ferry legend. It has no automatic meaning elsewhere.

Trace `silver-heron-initial` (incomplete) → `silver-heron-revised` (complete).

## Branch ledger

**Can the catalog name the woman with a branch as Peace?**

The panel shows a branch and a closed ledger. The companion book for the series pairs Peace with both. Plenty shares the branch alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The local key favors Peace. | selected | unresolved |
| The local key favors Plenty. | rejected | unresolved |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Setting | series handbook | series handbook | pass → fail |
| Clues | branch, closed ledger | closed ledger | pass (unchanged) |

**Why these senses matter**

- Setting · [attribute key](../../tables/entries/allegorical-attribute.md) — The relevant code belongs to the commissioned series.
- Clues · [companion attribute](../../tables/entries/allegorical-attribute.md) — The ledger distinguishes the two entries in the handbook.
- Context · [allegory](../../tables/entries/metaphor-metonymy-symbol-allegory-allusion.md) — Naming one figure leaves the allegory's larger argument open.

**Initial reading** · The combination supports Peace under this key.

**Change one input** · The binding proves the key came from a later schoolbook that borrowed the design. The original key is missing.

**Setting of the comparison** · series handbook → later schoolbook. All other check inputs stay fixed.

**Revised reading** · Set aside the identification based on that key. There is no positive case for Plenty either.

Trace `branch-ledger-initial` (complete) → `branch-ledger-revised` (incomplete).

## Reversed cloister

**Do the scenes continue clockwise from the entry?**

A room has a signed plan for the original doorway. The first scene shows a courier leaving. The route study calls for a numbered continuation. A later diagram omits all numbers.

| Competing reading | Initially | After the change |
|---|---|---|
| The clockwise continuation has documentary support. | rejected | selected |
| The route is still conjectural. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Setting | original entrance | original entrance | pass (unchanged) |
| Clues | courier | next number clockwise | fail → pass |

**Why these senses matter**

- Setting · [cycle route](../../tables/entries/narrative-cycle.md) — The route starts at the historical access point.
- Clues · [scene transition](../../tables/entries/narrative-cycle.md) — A repeated costume could mark a different visit by the courier.
- Context · [plot dependency](../../tables/entries/plot-function.md) — A causal dependency can suggest an order without locating a scene.

**Initial reading** · The proposed start is defensible. The direction still needs evidence.

**Change one input** · A photograph shows the next original number on the clockwise panel.

**Clues present** · courier → courier, next number clockwise. All other check inputs stay fixed.

**Revised reading** · Numbering now supports the proposed path. It cannot establish how every visitor walked.

Trace `reversed-cloister-initial` (incomplete) → `reversed-cloister-revised` (complete).

## Bank mark

**Does the word bank in a shipping note mean the river edge?**

The note comes from harbor operations. Both river landings and payments occur in the file. A local abbreviation for the eastern mooring appears beside the word.

| Competing reading | Initially | After the change |
|---|---|---|
| The location sense fits this line. | selected | retained-option |
| The note records a financial transaction. | rejected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Setting | harbor operations | harbor operations | pass (unchanged) |
| Clues | eastern mooring, shipping note | eastern mooring | pass → fail |

**Why these senses matter**

- Setting · [use context](../../tables/entries/meaning-reference-interpretation-use.md) — The comparison uses the harbor's own usage.
- Clues · [lexical ambiguity](../../tables/entries/ambiguity-vagueness.md) — The local place abbreviation helps resolve the two readings.
- Context · [subject diagnostic](../../tables/entries/iconographic-identification.md) — A discriminating detail can identify one subject even when the main clue is shared.

**Initial reading** · The mooring reference supports the location reading.

**Change one input** · An uncropped scan puts the mooring code on the next entry instead.

**Clues present** · eastern mooring, shipping note → shipping note. All other check inputs stay fixed.

**Revised reading** · The page still concerns shipping. Keep both readings in play until a closer cue identifies the sense.

Trace `bank-mark-initial` (complete) → `bank-mark-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
