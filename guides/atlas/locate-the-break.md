# Does the break belong to the verse or to this copy?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-the-break`

**For whom** · A poetry editor comparing a typeset page with a reading copy.

Identify the unit whose boundary matters. Locate the mark in a witness that preserves that unit. Look for the relation between the words on either side before classifying the break.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit examined | matches | Unit in the proposed reading | — |
| Support | Relations visible | covers every item in | Relations needed for classification | — |

**Where to stop** · A layout can support more than one performance. A recording can document a pause without proving a line break in the text.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Do three review cards use the same request template?](#review-template)
- [Can the marking sheet assess both parts of a reading objective?](#lesson-break)

## Folded line

**Does the poet leave the adjective hanging at the line end?**

On a phone the adjective is the last word on a row. Its noun starts the next. The transcription wraps automatically. The edition preserves the dependency in this wording.

| Competing reading | Initially | After the change |
|---|---|---|
| The break is a documented enjambment. | rejected | selected |
| The visible break may be a display effect. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | screen row | verse line | fail → pass |
| Support | adjective, noun | adjective, noun | pass (unchanged) |

**Why these senses matter**

- Unit · [verse edge](../../tables/entries/enjambment.md) — The claim depends on lineation in the edition.
- Support · [open syntax](../../tables/entries/enjambment.md) — The noun completes the adjective's phrase across the apparent break.
- Context · [verse line](../../tables/entries/stanza-form.md) — An individual line needs a stable boundary before it can be grouped.

**Initial reading** · The grammar fits. The screen cannot settle the verse boundary.

**Change one input** · The page proof shows an intentional line end after the adjective at exactly this point.

**Unit examined** · screen row → verse line. All other check inputs stay fixed.

**Revised reading** · The line break now has textual support and interrupts a connected phrase.

Trace `folded-line-initial` (incomplete) → `folded-line-revised` (complete).

## Middle breath

**Is the recorded pause inside the sixth line?**

A marked reading copy places a full clause and a measured pause midway through the sixth line. The proposed annotation requires both a phrase ending and a pause.

| Competing reading | Initially | After the change |
|---|---|---|
| The annotation identifies an internal break. | selected | rejected |
| The pause occurs at a line end. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | within line | within line | pass → fail |
| Support | clause end, pause | clause end, pause | pass (unchanged) |

**Why these senses matter**

- Unit · [caesural position](../../tables/entries/caesura.md) — An internal division must fall between the verse boundaries.
- Support · [performed pause](../../tables/entries/caesura.md) — Both are required by this performance annotation.
- Context · [prosodic boundary](../../tables/entries/meter-rhythm.md) — A prosodic boundary can coincide with a change in phrasing.

**Initial reading** · The copy supports a performed caesura at the clause ending.

**Change one input** · An original layout shows the reading copy had run two lines together. The pause separates them.

**Unit examined** · within line → line end. All other check inputs stay fixed.

**Revised reading** · Keep the measured pause. Reclassify its location as a verse boundary.

Trace `middle-breath-initial` (complete) → `middle-breath-revised` (incomplete).

## Harbor return

**Does the harbor passage qualify as a third return under the editor's rule?**

The index allows a new port name inside a fixed question at the end of a stanza. Two returns are complete. The third ends with the question but its opening words are smudged.

| Competing reading | Initially | After the change |
|---|---|---|
| A third return has been demonstrated. | rejected | selected |
| Only two returns can be verified. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | question frame | question frame | pass (unchanged) |
| Support | final position | final position, stable opening | fail → pass |

**Why these senses matter**

- Unit · [refrain unit](../../tables/entries/refrain-variation.md) — The index permits a name to vary inside that frame.
- Support · [refrain core](../../tables/entries/refrain-variation.md) — The opening is part of the invariant wording.
- Context · [textual witness](../../tables/entries/textual-variant.md) — Differences in a witness can change what an editor can compare.

**Initial reading** · The third placement fits. Its core wording needs a clearer witness.

**Change one input** · A sharper scan restores the fixed opening before the new port name.

**Relations visible** · final position → final position, stable opening. All other check inputs stay fixed.

**Revised reading** · The third return satisfies this rule. It remains a verbal variant.

Trace `harbor-return-initial` (incomplete) → `harbor-return-revised` (complete).

## Review template

**Do three review cards use the same request template?**

The archivist compares the request phrase on each card. All three share the introductory phrase and the open slot for an object required by the rule. Their closing words differ.

| Competing reading | Initially | After the change |
|---|---|---|
| The cards share the request template. | selected | rejected |
| The cards fall short of the common pattern the rule requires. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | phrase | phrase | pass (unchanged) |
| Support | introduction, object slot | introduction, object slot | pass → fail |

**Why these senses matter**

- Unit · [phrase](../../tables/entries/lexeme-word-phrase-clause-sentence-utterance.md) — The comparison concerns a phrase within a longer message.
- Support · [template](../../tables/entries/pattern-regularity-motif-template-pattern-formation.md) — Both a stable part and a variable position define this template.
- Context · [refrain core](../../tables/entries/refrain-variation.md) — Verbal recurrence can survive replacement inside a slot.

**Initial reading** · The three requests have the required common structure.

**Change one input** · The catalog introduces a stricter template with a shared closing formula. The three cards still end differently.

**Relations needed for classification** · introduction, object slot → introduction, object slot, closing formula. All other check inputs stay fixed.

**Revised reading** · Under the stricter rule the three cards share a beginning and a slot, but no longer count as one template.

Trace `review-template-initial` (complete) → `review-template-revised` (incomplete).

## Lesson break

**Can the marking sheet assess both parts of a reading objective?**

The objective asks pupils to locate a clause boundary and explain the pause. The sheet scores only the location. Its heading names the full two-part objective.

| Competing reading | Initially | After the change |
|---|---|---|
| The marks cover both parts of the curriculum objective. | rejected | rejected |
| An explanation can go unassessed. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | location and reason | location and reason | pass → fail |
| Support | location | location, reason | fail (unchanged) |

**Why these senses matter**

- Unit · [learning objective](../../tables/entries/education-instruction-curriculum-learning-objective-educational-assessment.md) — The sheet's heading can claim to assess the whole objective or only a part.
- Support · [construct underrepresentation](../../tables/entries/proxy-construct-validity.md) — Leaving out the explanation narrows the construct being assessed.
- Context · [phrase juncture](../../tables/entries/caesura.md) — A clause ending can support an explanation for a pause.

**Initial reading** · A learner can earn every available mark without explaining anything.

**Change one input** · The teacher changes the sheet's heading to location only. The curriculum objective stays in force.

**Unit examined** · location and reason → location only. All other check inputs stay fixed.

**Revised reading** · The new heading states the limited task accurately. It still cannot represent the full objective.

Trace `lesson-break-initial` (incomplete) → `lesson-break-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
