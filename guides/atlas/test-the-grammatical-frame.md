# What does this expression do in this sentence?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-the-grammatical-frame`

**For whom** · An editor choosing a grammatical explanation for an unfamiliar form.

Preserve the surrounding construction. Identify the elements that carry the grammatical relation and check a contrasting context that could change the analysis. State whose usage or analysis supplies the comparison.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Frame | Construction observed | matches | Construction under review | — |
| Tests | Diagnostic evidence supplied | covers every item in | Evidence the proposed reading requires | — |

**Where to stop** · A diagnostic can work for one language or register and fail for another. Several compatible analyses may remain until a wider distribution of uses is available.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the dialogue retain a form the house guide would change in formal prose?](#editorial-voice)

## Mahi context

**Does the handout demonstrate both uses of mahi?**

One extract gives te mahi with an article. The second gives kei te mahi in a clause describing someone working. The annotation links both to the same base.

| Competing reading | Initially | After the change |
|---|---|---|
| The handout supplies a nominal and a verbal use. | selected | rejected |
| The handout supplies only a nominal example and an isolated gloss. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | aspect construction | aspect construction | pass → fail |
| Tests | article example, shared base | article example, shared base | pass (unchanged) |

**Why these senses matter**

- Frame · [verbal frame](../../tables/entries/word-class-distribution.md) — The second phrase contains the relevant verbal environment.
- Tests · [nominal frame](../../tables/entries/word-class-distribution.md) — The first occurrence has a determiner and the two forms can be compared.
- Context · [noun use](../../tables/entries/english-stress-shift.md) — A noun use in a particular frame need not classify every use of the form.

**Initial reading** · The two environments support distinct uses of the base.

**Change one input** · The editor discovers that the second example on the distributed sheet was replaced with the English word work.

**Construction observed** · aspect construction → English gloss only. All other check inputs stay fixed.

**Revised reading** · That copy lacks the needed Māori verbal frame. Restore the clause before making the comparison.

Trace `mahi-context-initial` (complete) → `mahi-context-revised` (incomplete).

## Edge marker

**Does this constructed language sample support the proposed clitic analysis?**

The same marker follows a whole possessor phrase. The final word can be a noun or a modifier. A stress record is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The sample supports both phrase-edge attachment and spoken dependence. | unresolved | selected |
| The form is independently stressed under the test conditions. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | phrase edge | phrase edge | pass (unchanged) |
| Tests | **unknown** | unstressed, needs adjacent host | unresolved → pass |

**Why these senses matter**

- Frame · [attachment domain](../../tables/entries/clitic-host.md) — The marker follows the entire possessor despite a change in its last word.
- Tests · [phonological host](../../tables/entries/clitic-host.md) — The proposed analysis requires evidence of phonological dependence as well as position.
- Context · [candidate span](../../tables/entries/syntactic-constituency.md) — A candidate constituent can include several words before the attachment site.

**Initial reading** · The syntactic behavior fits. Prosodic evidence is still missing.

**Change one input** · Recordings show no independent stress and attachment to the nearest host under both word orders.

**Diagnostic evidence supplied** · **unknown** → unstressed, needs adjacent host. All other check inputs stay fixed.

**Revised reading** · Both diagnostics now support the proposed analysis in this sample.

Trace `edge-marker-initial` (incomplete) → `edge-marker-revised` (complete).

## Lamps agree

**Does the house proximity rule support are in this caption?**

The caption says “Neither the mirror nor the lamps are clean.” The house guide follows the nearer subject in mixed-number coordinations.

| Competing reading | Initially | After the change |
|---|---|---|
| The plural follows the house rule. | selected | rejected |
| The nearer subject calls for a singular. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | neither nor coordination | neither nor coordination | pass (unchanged) |
| Tests | lamps nearest, plural controller | lamps nearest, plural controller | pass → fail |

**Why these senses matter**

- Frame · [negative coordination](../../tables/entries/neither-agreement.md) — The two explicit subjects form a coordination.
- Tests · [nearest conjunct](../../tables/entries/neither-agreement.md) — The word nearest the verb is the plural head of the second conjunct.
- Context · [agreement controller](../../tables/entries/spanish-adjective-agreement.md) — An agreement controller is the expression whose features govern a dependent form.

**Initial reading** · The plural follows lamps under the declared convention.

**Change one input** · The caption is reordered to place the mirror after nor, leaving are untouched.

**Diagnostic evidence supplied** · lamps nearest, plural controller → mirror nearest, singular controller. All other check inputs stay fixed.

**Revised reading** · Change the verb to is or recast the caption under that guide.

Trace `lamps-agree-initial` (complete) → `lamps-agree-revised` (incomplete).

## Editorial voice

**Can the dialogue retain a form the house guide would change in formal prose?**

The text is a recorded interview. The agreement form is attested in the conversation and the transcript policy preserves the speaker’s grammar. The guide for edited exposition prefers the formal variant.

| Competing reading | Initially | After the change |
|---|---|---|
| The transcript convention supports retaining the form. | selected | rejected |
| The passage is governed by the rule for expository prose. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | recorded interview | recorded interview | pass → fail |
| Tests | attested usage, transcript policy | attested usage, transcript policy | pass (unchanged) |

**Why these senses matter**

- Frame · [genre](../../tables/entries/register-style-genre-variety-idiolect.md) — The genre determines which editorial convention governs.
- Tests · [usage](../../tables/entries/syntax-grammar-acceptability-grammaticality-usage.md) — The decision needs both the actual usage and a policy for handling it.
- Context · [agreement register](../../tables/entries/neither-agreement.md) — A register distinction prevents a rule for formal prose from erasing a spoken example.

**Initial reading** · The transcript should preserve the recorded usage under the stated policy.

**Change one input** · The passage is identified instead as the reporter’s own introduction outside the transcript.

**Construction observed** · recorded interview → edited exposition. All other check inputs stay fixed.

**Revised reading** · Use the convention for the introduction. The permission to preserve interview grammar no longer controls it.

Trace `editorial-voice-initial` (complete) → `editorial-voice-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
