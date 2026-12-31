# Does the passage have the same force in its new setting?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-a-passage-in-context`

**For whom** · An editor comparing a reading, instruction or quotation across communities and dates.

Locate the passage within its source and within the document that presents it. Determine what role the words play in each setting. Check which features of the source survive a move across speakers, periods or traditions.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Role | Function of the cited passage | matches | Function assumed in the interpretation | — |
| Context | Context documented by the editor | covers every item in | Context needed to sustain the reading | — |

**Where to stop** · A textual comparison can establish wording, selection and use within a documented setting. It cannot settle authority across traditions or supply the speaker's intentions.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Autumn reading

**Does the archive establish which reading was assigned to the autumn gathering?**

The booklet names an appointed selection and gives the date and paragraph limits. Two cycles use that date with different readings. The cycle label is absent.

| Competing reading | Initially | After the change |
|---|---|---|
| The booklet identifies the assignment for the specified cycle. | unresolved | selected |
| It may come from the other cycle. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Role | appointed selection | appointed selection | pass (unchanged) |
| Context | date, limits | date, limits, cycle | fail → pass |

**Why these senses matter**

- Role · [appointed reading](../../tables/entries/lectionary-selection.md) — The booklet records an assignment rather than a later recollection.
- Context · [lectionary cycle](../../tables/entries/lectionary-selection.md) — The date alone does not distinguish the two schedules.
- Context · [sacred cycle](../../tables/entries/religious-calendar.md) — The cycle governs the position of the reading in this community's calendar.

**Initial reading** · The selection is clear within the booklet. Its relationship to the requested cycle remains unresolved.

**Change one input** · The matching cover identifies the booklet as belonging to the requested cycle.

**Context documented by the editor** · date, limits → date, limits, cycle. All other check inputs stay fixed.

**Revised reading** · The assignment is supported for that date and cycle. Actual performance would need a service record.

Trace `autumn-reading-initial` (incomplete) → `autumn-reading-revised` (complete).

## Italic line

**Should the italic line appear in the script as a spoken response?**

The edition key identifies italics as directions. The page labels the following line as the assembly's response. The transcription question concerns the italic line alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The italic line belongs to the spoken response. | rejected | selected |
| It directs an action under the printed key. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Role | direction | spoken response | fail → pass |
| Context | edition key, speaker labels | edition key, speaker labels | pass (unchanged) |

**Why these senses matter**

- Role · [liturgical direction](../../tables/entries/liturgical-rubric.md) — The line's role determines how it enters the script.
- Context · [ritual speaker assignment](../../tables/entries/liturgical-rubric.md) — Both the typographic convention and the assigned speaker are documented.
- Context · [ritual](../../tables/entries/ritual-ceremony-observance-sacred-practice-symbolic-action.md) — A ritual can include actions as well as words.

**Initial reading** · Keep the italic direction outside the attributed speech.

**Change one input** · An errata sheet for this edition identifies that one line as a misprinted continuation of the assembly response.

**Function of the cited passage** · direction → spoken response. All other check inputs stay fixed.

**Revised reading** · The corrected line belongs to the spoken response in the edited script. This says nothing about whether everyone said it.

Trace `italic-line-initial` (incomplete) → `italic-line-revised` (complete).

## Town minutes

**May the sentence be printed as the chair's exact words?**

The minutes identify the speaker and occasion. The first catalog note labels the sentence a checked verbatim transcript. The editor needs the chair's exact wording for a caption.

| Competing reading | Initially | After the change |
|---|---|---|
| The cited sentence has the required quotation status. | selected | rejected |
| It may be the recorder's indirect summary. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Role | verbatim | verbatim | pass → fail |
| Context | speaker, occasion | speaker, occasion | pass (unchanged) |

**Why these senses matter**

- Role · [direct quotation](../../tables/entries/reported-speech.md) — A caption using quotation marks commits to the wording.
- Context · [reporting clause](../../tables/entries/reported-speech.md) — Attribution and context are established for this sentence.
- Context · [deictic center](../../tables/entries/deixis.md) — The speaker and occasion determine the original point of reference.

**Initial reading** · The initial description supports using the verified sentence as a quotation with its attribution.

**Change one input** · The minute taker identifies the sentence as a condensed indirect report and supplies the corrected catalog note.

**Function of the cited passage** · verbatim → indirect report. All other check inputs stay fixed.

**Revised reading** · Use it as attributed content in a paraphrase. Recover a primary wording record before printing a direct quotation.

Trace `town-minutes-initial` (complete) → `town-minutes-revised` (incomplete).

## Harbor word

**Does the paired archive show that the term broadened within the same genre?**

Earlier shipping notices document the specialist meaning. Later novels document the wider use. The novels lack reliable dates. The claim requires dated material from a common genre.

| Competing reading | Initially | After the change |
|---|---|---|
| The contrast documents a within-genre change. | rejected | rejected |
| Genre and timing both remain unresolved. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Role | cross genre | same genre | fail (unchanged) |
| Context | earlier dates | earlier dates, later dates | fail → pass |

**Why these senses matter**

- Role · [diachronic comparison](../../tables/entries/semantic-change.md) — The comparison must separate genre differences from temporal ones.
- Context · [earlier sense range](../../tables/entries/semantic-change.md) — Both sets need period evidence to support a historical contrast.
- Context · [use context](../../tables/entries/meaning-reference-interpretation-use.md) — A change of use context can affect which sense appears.

**Initial reading** · The current contrast combines genre and uncertain dating.

**Change one input** · Publication records establish the later dates of the novels. Their genre remains distinct.

**Context documented by the editor** · earlier dates → earlier dates, later dates. All other check inputs stay fixed.

**Revised reading** · The sequence is clearer. A matched series of notices or novels is still needed for the narrower claim.

Trace `harbor-word-initial` (incomplete) → `harbor-word-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
