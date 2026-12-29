# What difference does that choice of words make here?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-social-cue`

**For whom** · A subtitler deciding how to convey a relationship in a single line.

Identify the social cue. Compare the proposed reading with a local contrast, a participant's explanation or a response to the expression. Try the wording in another relationship before turning a local effect into a general rule.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Cue | Forms or devices present | includes | Cue under discussion | — |
| Reading | Locally supported interpretation | matches | Interpretation proposed for this line | — |

**Where to stop** · Social interpretation can be disputed among speakers. Record the voice behind an explanation. A missing response leaves uptake open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the request to clear the deck sound like an order to this crew?](#captains-request)

## Auntie at the door

**Is Auntie used as a neighborhood courtesy in this greeting?**

The transcript records Auntie followed by a personal name. The speaker explains that this is their usual respectful greeting to older neighbors.

| Competing reading | Initially | After the change |
|---|---|---|
| The form here expresses a neighborhood courtesy. | selected | rejected |
| The speaker is identifying a family relation in this greeting. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cue | Auntie, personal name | Auntie | pass (unchanged) |
| Reading | courtesy | courtesy | pass → fail |

**Why these senses matter**

- Cue · [kin vocative](../../tables/entries/kin-address.md) — The term appears directly in the greeting.
- Reading · [extended kin use](../../tables/entries/kin-address.md) — The explanation comes from this speaker about this exchange.
- Context · [genealogy](../../tables/entries/descent-kinship-pedigree-genealogy.md) — A genealogy would require independent evidence of a particular family line.

**Initial reading** · The speaker supplies a local reading. Family ties remain an independent matter.

**Change one input** · A corrected interview links the courtesy explanation to another greeting. For this one the speaker explicitly identifies a relative to a child.

**Locally supported interpretation** · courtesy → family identification. All other check inputs stay fixed.

**Revised reading** · The speaker's explanation now supports a family introduction. It still leaves the exact genealogical path open.

Trace `auntie-at-the-door-initial` (complete) → `auntie-at-the-door-revised` (incomplete).

## Another please

**Did the added please soften the request for the listener?**

A repeated request adds please. The speaker describes an attempt to soften the request. The listener describes the new version as more insistent.

| Competing reading | Initially | After the change |
|---|---|---|
| The recipient heard the wording as softer. | rejected | unresolved |
| The recipient heard more pressure. | selected | unresolved |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cue | please, repetition | please | pass (unchanged) |
| Reading | more pressure | softer | fail → unresolved |

**Why these senses matter**

- Cue · [request modifier](../../tables/entries/request-mitigation.md) — The speaker added the marker on the second turn.
- Reading · [request uptake](../../tables/entries/request-mitigation.md) — The question is about uptake. The speaker's intention supplies another observation.
- Context · [illocutionary directive](../../tables/entries/illocutionary-force-speech-acts.md) — Both turns still seek the same action.

**Initial reading** · The intended softening did not reach this listener.

**Change one input** · The interviewer withdraws the response as belonging to another conversation. Only the speaker's explanation remains.

**Locally supported interpretation** · more pressure → **unknown**. All other check inputs stay fixed.

**Revised reading** · The device and intention are documented. The listener's experience is open.

Trace `another-please-initial` (incomplete) → `another-please-revised` (incomplete).

## Chair for a day

**Does Chair invoke the office in this exchange?**

Meeting notes record the title Chair in a formal call for a ruling. A participant confirms that this was the address used for the presiding officer.

| Competing reading | Initially | After the change |
|---|---|---|
| The turn invokes an office. | selected | rejected |
| The turn playfully borrows an office title. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cue | Chair | Chair | pass (unchanged) |
| Reading | official address | official address | pass → fail |

**Why these senses matter**

- Cue · [social index](../../tables/entries/social-deixis.md) — The title is preserved in the transcript.
- Reading · [local key](../../tables/entries/social-deixis.md) — The account locates the turn in a formal proceeding.
- Context · [position](../../tables/entries/organization-role-authority.md) — The organizational position and the use of its name can be recorded separately.

**Initial reading** · The title addresses the presiding role in this turn.

**Change one input** · A time correction places the exchange in the rehearsal. Participants identify the mock ruling as a joke between friends.

**Locally supported interpretation** · official address → playful address. All other check inputs stay fixed.

**Revised reading** · The same title serves a playful role here. Actual appointment would need other evidence.

Trace `chair-for-a-day-initial` (complete) → `chair-for-a-day-revised` (incomplete).

## Captains request

**Did the request to clear the deck sound like an order to this crew?**

The skipper asks whether the crew could clear the deck. The crew describes the question as a normal command in their shipboard register. An observer hears it as a suggestion.

| Competing reading | Initially | After the change |
|---|---|---|
| The crew understood an order. | selected | rejected |
| The crew heard an optional suggestion. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Cue | request for action, question form | request for action | pass (unchanged) |
| Reading | routine command | routine command | pass → fail |

**Why these senses matter**

- Cue · [illocutionary directive](../../tables/entries/illocutionary-force-speech-acts.md) — An instruction can be phrased as a question.
- Reading · [register](../../tables/entries/register-style-genre-variety-idiolect.md) — The crew explains how a directive in this register is normally taken.
- Context · [request uptake](../../tables/entries/request-mitigation.md) — The listener's response can differ from an observer's account of politeness.

**Initial reading** · The crew's explanation supports an order in this exchange. Grammar alone would not settle the matter.

**Change one input** · The interviewer clarifies that the crew was explaining the usual form. For this exchange the crew explicitly reports hearing a suggestion during a break.

**Locally supported interpretation** · routine command → optional suggestion. All other check inputs stay fixed.

**Revised reading** · The usual register supplies a useful contrast. The listeners heard no order on this occasion.

Trace `captains-request-initial` (complete) → `captains-request-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
