# How did the observer come to know that?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `separate-the-observer`

**For whom** · A reader checking the chain from a field notebook to a published account.

Locate the source responsible for a claim. Reconstruct how that source could know it and which parts of the chain survive. Mark the point where a participant's explanation, a direct observation or an inference enters the account.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Source | Voices actually documented | includes | Voice the claim depends on | — |
| Path | Links recorded from encounter to claim | covers every item in | Links the inference needs | — |

**Where to stop** · The route to a claim can be well documented even when the claim is mistaken. Treat silence and restricted access as limits on what this record can show.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Is the chair a firsthand witness to the bridge closure?](#bridge-report)

## Return gift

**Does the record show a host distinguishing a return gift from a first gift?**

The field report gives the analyst's two codes and examples of both visits. A host interview is listed but the relevant explanation has not been transcribed.

| Competing reading | Initially | After the change |
|---|---|---|
| A host's explanation documents this distinction. | rejected | selected |
| The present record shows only the analyst's distinction. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Source | analyst | host | fail → pass |
| Path | both visits, contrast explained | both visits, contrast explained | pass (unchanged) |

**Why these senses matter**

- Source · [category speaker](../../tables/entries/emic-etic.md) — The interview listing supplies no words from a host.
- Path · [category elicitation](../../tables/entries/emic-etic.md) — The analyst gives a reason for separating the examples.
- Context · [cultural practice](../../tables/entries/culture-subculture-heritage-tradition-cultural-practice.md) — The activity can be compared under several descriptions.

**Initial reading** · The record explains the codes. It has yet to document the hosts making the contrast.

**Change one input** · The interview transcript adds a host's explanation of the very same contrast in these two visits.

**Voices actually documented** · analyst → analyst, host. All other check inputs stay fixed.

**Revised reading** · The contrast is attested for this host. Others may describe the visits differently.

Trace `return-gift-initial` (incomplete) → `return-gift-revised` (complete).

## Evening page

**Can the editor say the observer noted repetition during the meeting?**

A dated pocket entry by the observer records the question twice and marks it as repeated. Its page number is cited in the evening expansion.

| Competing reading | Initially | After the change |
|---|---|---|
| The earlier note already records repetition. | selected | rejected |
| Repetition is documented only in the expansion. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Source | observer | observer | pass (unchanged) |
| Path | pocket entry, meeting date, repetition mark | pocket entry, meeting date, repetition mark | pass → fail |

**Why these senses matter**

- Source · [field jotting](../../tables/entries/ethnographic-fieldnote.md) — The jotting and expansion have the same author.
- Path · [note lineage](../../tables/entries/ethnographic-fieldnote.md) — These features connect the observation to the earlier page.
- Context · [quotation verification](../../tables/entries/reported-speech.md) — A claim about exact wording would need a stronger comparison.

**Initial reading** · The early entry supports a limited claim about repetition.

**Change one input** · An image of the original shows the question once with no mark. The annotated copy was prepared that evening.

**Links recorded from encounter to claim** · pocket entry, meeting date, repetition mark → pocket entry, meeting date. All other check inputs stay fixed.

**Revised reading** · The repetition now appears only in the evening account. Its occurrence during the meeting is still possible.

Trace `evening-page-initial` (complete) → `evening-page-revised` (incomplete).

## Back room

**Has the observer checked whether a staff role restricted the range of views heard?**

The observer interviewed colleagues as their supervisor. A second interviewer working independently compared responses to the same prompt from the same volunteers.

| Competing reading | Initially | After the change |
|---|---|---|
| The report examines a possible effect of the observer's role. | selected | rejected |
| It discloses the role without a matched comparison. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Source | supervisor, independent interviewer | independent interviewer | pass (unchanged) |
| Path | same volunteers, same prompt | same volunteers, same prompt | pass → fail |

**Why these senses matter**

- Source · [access condition](../../tables/entries/researcher-positionality.md) — The second interviewer supplies a different relationship.
- Path · [reflexive check](../../tables/entries/researcher-positionality.md) — These features make a comparison of responses more informative.
- Context · [source perspective](../../tables/entries/historical-source-role.md) — The standpoint of a source matters when interpreting what it can report.

**Initial reading** · The matched comparison examines a specific concern. It cannot isolate the role from every other difference.

**Change one input** · The second interviewer confirms that only a different group was available.

**Links recorded from encounter to claim** · same volunteers, same prompt → same prompt. All other check inputs stay fixed.

**Revised reading** · The project still offers two perspectives. It lacks the matched check claimed for these volunteers.

Trace `back-room-initial` (complete) → `back-room-revised` (incomplete).

## Bridge report

**Is the chair a firsthand witness to the bridge closure?**

A respected chair reports that the footbridge was closed at noon. An event diary places the chair at the bridge and records the barrier in the chair's own notes.

| Competing reading | Initially | After the change |
|---|---|---|
| The record establishes a firsthand account. | selected | rejected |
| The chair is relaying another person's report. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Source | chair | chair | pass (unchanged) |
| Path | at bridge, noon, barrier seen | at bridge, noon, barrier seen | pass → fail |

**Why these senses matter**

- Source · [credibility](../../tables/entries/trust-credibility-reputation-legitimacy-reliance.md) — Standing in the community may affect credibility but does not establish presence.
- Path · [observation](../../tables/entries/claim-evidence.md) — The observation must connect the person, time and event.
- Context · [field encounter](../../tables/entries/ethnographic-fieldnote.md) — The setting of an encounter limits what it can establish.

**Initial reading** · This diary supplies more than the chair's reputation. It records a direct observation at noon.

**Change one input** · A corrected diary places the chair across town at noon and attributes the information to a caller.

**Links recorded from encounter to claim** · at bridge, noon, barrier seen → noon. All other check inputs stay fixed.

**Revised reading** · The chair remains the source of this report. The observation belongs to someone else.

Trace `bridge-report-initial` (complete) → `bridge-report-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
