# Whose position does this sentence express?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-the-claim`

**For whom** · A reader quoting a religious text in a short introduction.

Recover the heading or cue that gives the sentence its job. Check that the record links it to the right passage, argument or occasion. A quotation can be accurate down to its last word and still put a view in the wrong mouth.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Function | Work the sentence does | matches | Role claimed in the introduction | — |
| Link | Links preserved in the evidence | covers every item in | Links needed to place the sentence | — |

**Where to stop** · A defensible attribution in one text or event does not establish a person's private conviction or the position of a whole tradition.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the exchange actually challenge the claim that every exhibit has a date?](#counterexample)

## Little word

**Can the caption call the small word an explanation of the final noun?**

A transcription labels the word as a gloss and identifies the verse. Two nouns occur at the end of the line. A cropped image omits the connecting mark.

| Competing reading | Initially | After the change |
|---|---|---|
| The caption identifies the word explained. | rejected | selected |
| The gloss can be located only at verse level. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Function | explanation | explanation | pass (unchanged) |
| Link | verse | verse, final noun | fail → pass |

**Why these senses matter**

- Function · [gloss function](../../tables/entries/biblical-gloss.md) — The editor classifies the word as a gloss.
- Link · [gloss lemma](../../tables/entries/biblical-gloss.md) — The verse contains two plausible targets.
- Context · [textual witness](../../tables/entries/textual-variant.md) — The wording offered as text has to be distinguished from a comment upon it.

**Initial reading** · The evidence places an explanation in the verse but cannot attach it to the final noun.

**Change one input** · The uncut image shows a matching pair of signs at the gloss and the final noun.

**Links preserved in the evidence** · verse → verse, final noun. All other check inputs stay fixed.

**Revised reading** · The caption can attach the explanation to that noun while leaving its author open.

Trace `little-word-initial` (incomplete) → `little-word-revised` (complete).

## Opening denial

**Does the article present the denial as an objection answered later?**

The excerpt is headed first objection. A cross-reference in the first reply repeats the denial and points to this question.

| Competing reading | Initially | After the change |
|---|---|---|
| The denial is the target of a reply. | selected | rejected |
| The section labels place the denial elsewhere. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Function | objection | objection | pass → fail |
| Link | question, reply to denial | question, reply to denial | pass (unchanged) |

**Why these senses matter**

- Function · [scholastic objection](../../tables/entries/scholastic-disputation.md) — The opening heading assigns the denial a role.
- Link · [particular reply](../../tables/entries/scholastic-disputation.md) — The matching reply ties the two positions together.
- Context · [conclusion](../../tables/entries/statement-proposition-premise-conclusion-argument.md) — A conclusion inside one argument need not conclude the whole article.

**Initial reading** · The headings and reply support attribution to the objection.

**Change one input** · A full page shows the heading was supplied by a mistaken excerptor. The denial falls under the resolution and echoes an earlier objection.

**Work the sentence does** · objection → resolution. All other check inputs stay fixed.

**Revised reading** · The reply still answers the earlier argument. The quoted occurrence belongs to the resolution.

Trace `opening-denial-initial` (complete) → `opening-denial-revised` (incomplete).

## Two recitals

**Does the recording document a communal profession at this service?**

A transcript labels the segment as a profession. The event log links the file to the service. The speaker list has been lost.

| Competing reading | Initially | After the change |
|---|---|---|
| The evidence documents a profession by the congregation. | unresolved | selected |
| The speaker gave the words in a personal capacity. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Function | profession | profession | pass (unchanged) |
| Link | **unknown** | service, congregation | unresolved → pass |

**Why these senses matter**

- Function · [profession role](../../tables/entries/profession-of-faith.md) — The label supplies a function.
- Link · [profession report](../../tables/entries/profession-of-faith.md) — The event is established. The identity of those speaking remains unknown.
- Context · [confessional formula](../../tables/entries/doctrine-opinion.md) — Recognition of a creed identifies the formula without identifying its use.

**Initial reading** · The speaker question prevents attributing this act to the assembly.

**Change one input** · A recording note places the congregational response in this segment of the service.

**Links preserved in the evidence** · **unknown** → service, congregation. All other check inputs stay fixed.

**Revised reading** · Both the act and its participants are now identified at the group level.

Trace `two-recitals-initial` (incomplete) → `two-recitals-revised` (complete).

## Counterexample

**Did the exchange actually challenge the claim that every exhibit has a date?**

Two catalogers use the same definition of date. One offers a single undated exhibit from inside the collection as a counterexample to the universal claim.

| Competing reading | Initially | After the change |
|---|---|---|
| The exchange contains a substantive refutation. | selected | rejected |
| The apparent exception falls outside the claim. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Function | substantive challenge | substantive challenge | pass (unchanged) |
| Link | within collection, no date | within collection, no date | pass → fail |

**Why these senses matter**

- Function · [substantive disagreement](../../tables/entries/conceptual-dispute.md) — The catalogers disagree on a fact under a common definition.
- Link · [refutation](../../tables/entries/validity-soundness-proof-demonstration-refutation.md) — The exhibit has to belong to the class and lack a date.
- Context · [scholastic objection](../../tables/entries/scholastic-disputation.md) — An objection can be evaluated separately from its place in a dialogue.

**Initial reading** · The item defeats the universal claim under their definition.

**Change one input** · A catalog correction moves the item to the neighboring institution's collection. No other example is offered.

**Links preserved in the evidence** · within collection, no date → no date. All other check inputs stay fixed.

**Revised reading** · There is still substantive disagreement. The example no longer refutes this claim.

Trace `counterexample-initial` (complete) → `counterexample-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
