# Did the practice travel by this route?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-a-transfer`

**For whom** · A historian tracing a proposed line of transmission.

State the feature precisely. Require an encounter earlier than the first local instance and a record connecting that encounter to uptake. Decide in advance what would distinguish this route from parallel change.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Order | Documented contact | falls strictly before | First local example | year |
| Link | Traces in hand | covers every item in | Links needed for this route | — |

**Where to stop** · Dates are years in an invented chronology. Earlier contact only opens a route. The proposed test supports that route for the named feature and leaves other possible influences alive.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Lantern procession

**Did the river community borrow its lantern circuit from the port?**

Two communities walk with lanterns. A river delegate visited the port in 1911. A river register first mentions the circuit in 1914. Only the delegate’s name survives in the visitor book.

| Competing reading | Initially | After the change |
|---|---|---|
| The visitor introduced the port circuit. | retained-option | selected |
| Both groups independently adapted a widespread use of lanterns. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Order | 1911 | 1914 | pass (unchanged) |
| Link | visit | visit, teaching of the circuit | fail → pass |

**Why these senses matter**

- Order · [religious contact](../../tables/entries/religious-borrowing.md) — The visit could precede local adoption.
- Link · [borrowed practice](../../tables/entries/religious-borrowing.md) — A visit needs a link to this particular route and action.
- Context · [cultural practice](../../tables/entries/culture-subculture-heritage-tradition-cultural-practice.md) — The order of stops could distinguish a taught circuit from separate uses of a widely available object.

**Initial reading** · Chronology permits borrowing. Seek evidence for what the visitor did on returning.

**Change one input** · A signed 1912 program says the delegate taught the port’s three-stop circuit to river organizers.

**Traces in hand** · visit → visit, teaching of the circuit. All other check inputs stay fixed.

**Revised reading** · Teaching the distinctive sequence supports transmission. It leaves open whether local participants gave the stops the same meaning.

Trace `lantern-procession-initial` (incomplete) → `lantern-procession-revised` (complete).

## Return to silence

**Did a visiting reformer bring silent meetings back to the valley?**

The reformer arrived in 1889. A meeting minute dated 1887 already records silence. The reformer’s notes name the valley group and describe coaching it in the method.

| Competing reading | Initially | After the change |
|---|---|---|
| The visitor restored the practice. | rejected | unresolved |
| The practice could already have resumed before the visit. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Order | 1889 | 1887 | fail → pass |
| Link | coaching, named recipients | coaching, named recipients | pass (unchanged) |

**Why these senses matter**

- Order · [restoration claim](../../tables/entries/religious-reform-revival.md) — A restoration attributed to the visitor must follow the visit.
- Link · [movement reception](../../tables/entries/religious-reform-revival.md) — The notes link the visitor to these participants.

**Initial reading** · The earlier minute defeats the proposed starting date. It is consistent with later reinforcement.

**Change one input** · A binder correction places the earliest minute in 1897.

**First local example** · 1887 → 1897. All other check inputs stay fixed.

**Revised reading** · The new order and coaching record support the proposed route. Evidence of an older practice and a break is still needed for the word restored.

Trace `return-to-silence-initial` (incomplete) → `return-to-silence-revised` (complete).

## Dock loan

**Did a sailors’ term enter the inland vocabulary through the canal crews?**

An inland glossary dates the local form to 1860. A letter describes the first canal meeting, with crews teaching that term to merchants, but the year of the meeting is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The documented meeting introduced the term inland. | unresolved | rejected |
| The crews learned an established inland expression and later taught it to outsiders. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Order | **unknown** | 1860 | unresolved → fail |
| Link | form match, named transmission | form match, named transmission | pass (unchanged) |

**Why these senses matter**

- Order · [borrowing direction](../../tables/entries/language-contact.md) — Direction depends on a dated encounter.
- Link · [lexical loan](../../tables/entries/language-contact.md) — The letter preserves both the word and the act of teaching.
- Context · [lexeme](../../tables/entries/lexeme-word-phrase-clause-sentence-utterance.md) — Check that the inland form denotes the same occupational concept before inferring transmission.

**Initial reading** · Keep the teaching episode separate from the claim of introduction until its year is known.

**Change one input** · The dated reverse of the letter places that first canal meeting in 1872.

**Documented contact** · **unknown** → 1872. All other check inputs stay fixed.

**Revised reading** · The inland form predates that route. Investigate earlier contact before asserting the opposite direction.

Trace `dock-loan-initial` (incomplete) → `dock-loan-revised` (incomplete).

## Festival campaign

**Did the city’s civic festival replace a school’s religious observance?**

The campaign began in 1930. The school calendar first shows the civic event in 1932. The city circular reached the school, but household attendance reports also show a generational change.

| Competing reading | Initially | After the change |
|---|---|---|
| An administrative transfer displaced the earlier observance. | unresolved | selected |
| Participation was already changing across cohorts, and the events might have coexisted. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Order | 1930 | 1932 | pass (unchanged) |
| Link | school receipt | school receipt, replacement directive | fail → pass |

**Why these senses matter**

- Order · [civil observance](../../tables/entries/civil-religion.md) — The campaign precedes the first calendar listing.
- Link · [institutional differentiation](../../tables/entries/secularization.md) — Institutional substitution needs a decision about the earlier event.
- Context · [cohort replacement](../../tables/entries/secularization.md) — New cohorts can alter participation even when individuals retain their practices.

**Initial reading** · The circular establishes contact. Compare the two timetables and find the school’s decision.

**Change one input** · A head teacher’s order assigns the civic event to the period vacated by cancelling the observance.

**Traces in hand** · school receipt → school receipt, replacement directive. All other check inputs stay fixed.

**Revised reading** · The order supports replacement in the school calendar. It cannot measure private belief or explain the household trend.

Trace `festival-campaign-initial` (incomplete) → `festival-campaign-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
