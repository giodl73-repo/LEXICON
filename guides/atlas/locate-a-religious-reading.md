# Which claim is warranted by this text or practice?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-a-religious-reading`

**For whom** · A reader comparing a teaching, a historical practice and an interpretation of a passage.

Name the witness and what sort of authority it has. Check the language or practice in its own setting. Require separate support for a stronger claim about another community, the whole history or the only possible reading.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Witness | Setting of the evidence | matches | Setting of the stated conclusion | — |
| Basis | Features supported by the witness | covers every item in | Features the proposed reading needs | — |

**Where to stop** · An institutional explanation tells us how a body teaches or prescribes something. An interpretation that makes sense of a passage can coexist with other accounts of the text.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can a service guide establish what this parish actually did?](#parish-practice)

## Creed timeline

**Does this classroom note express eternal generation in the cited exposition?**

The note identifies the Orthodox exposition of the Nicene Creed. It describes the Son’s relation to the Father as timeless and marks the human birth separately.

| Competing reading | Initially | After the change |
|---|---|---|
| The note preserves the distinction in this account. | selected | rejected |
| The note puts the Son’s first existence inside the human timeline. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Witness | Orthodox Nicene exposition | Orthodox Nicene exposition | pass (unchanged) |
| Basis | no temporal beginning, human birth distinguished | no temporal beginning, human birth distinguished | pass → fail |

**Why these senses matter**

- Witness · [creed community](../../tables/entries/divine-sonship.md) — The exercise explicitly identifies the teaching to be explained.
- Basis · [eternal generation](../../tables/entries/divine-sonship.md) — Both features are present in the note.
- Context · [creedal text](../../tables/entries/profession-of-faith.md) — Check the explanation against the particular creed being studied.

**Initial reading** · Keep the note as a description of this teaching.

**Change one input** · A revised chart now labels the birth as the first moment of the Son’s existence.

**Features supported by the witness** · no temporal beginning, human birth distinguished → first existence at birth, human birth distinguished. All other check inputs stay fixed.

**Revised reading** · Correct the chart. In this exposition the birth and the eternal relation answer different questions.

Trace `creed-timeline-initial` (complete) → `creed-timeline-revised` (incomplete).

## Communion display

**Can the display give temperance as one reason for the change?**

The case follows nineteenth-century American Methodism. It pairs a recommendation from a temperance committee with a record of preserved juice becoming available.

| Competing reading | Initially | After the change |
|---|---|---|
| The documentation supports a temperance motive. | selected | rejected |
| The materials document a supply method alone. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Witness | American Methodist history | American Methodist history | pass (unchanged) |
| Basis | committee concern, juice recommendation, storage method | committee concern, juice recommendation | pass → fail |

**Why these senses matter**

- Witness · [cup tradition](../../tables/entries/communion-cup.md) — The display limits the claim to the setting of the evidence.
- Basis · [temperance aim](../../tables/entries/communion-cup.md) — The committee’s position links a reform concern to the proposed element.
- Context · [religious reform](../../tables/entries/religious-reform-revival.md) — A reform movement gives context to the choice of an alternative.

**Initial reading** · The committee material supports a motive and the preservation record illustrates feasibility.

**Change one input** · The display loan ends and the file now contains only the technical account of juice storage.

**Features supported by the witness** · committee concern, juice recommendation, storage method → storage method. All other check inputs stay fixed.

**Revised reading** · The remaining evidence shows feasibility. Restore a historical source for the motive.

Trace `communion-display-initial` (complete) → `communion-display-revised` (incomplete).

## Livestock domain

**Can the handout explain the later livestock by referring to the earlier warning?**

The handout reproduces the warning about animals in the fields, the report of loss and the later order to shelter livestock. It presents a restricted reading as one possibility.

| Competing reading | Initially | After the change |
|---|---|---|
| The handout supplies the basis for the proposed reading. | selected | rejected |
| The handout omits the limiting phrase on which the reading rests. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Witness | field livestock | field livestock | pass → fail |
| Basis | loss report, later shelter instruction | loss report, later shelter instruction | pass (unchanged) |

**Why these senses matter**

- Witness · [warning group](../../tables/entries/plague-narrative-scope.md) — The first warning identifies a smaller possible group.
- Basis · [later threat](../../tables/entries/plague-narrative-scope.md) — The reader can compare the reported loss with a later threat.
- Context · [quantifier domain](../../tables/entries/quantifier-scope.md) — The range of a quantifier can be supplied by nearby discourse.

**Initial reading** · The comparison supports a possible reading while leaving the fate of individual animals open.

**Change one input** · The opening line is replaced by a paraphrase that drops all mention of the fields.

**Setting of the evidence** · field livestock → unrestricted livestock. All other check inputs stay fixed.

**Revised reading** · The abbreviated handout no longer supplies the restriction. Restore the earlier wording to show the argument.

Trace `livestock-domain-initial` (complete) → `livestock-domain-revised` (incomplete).

## Parish practice

**Can a service guide establish what this parish actually did?**

The denominational guide specifies one practice. A parish register and a dated observer’s report also record its performance at the service in question.

| Competing reading | Initially | After the change |
|---|---|---|
| There is evidence of local performance. | selected | rejected |
| There is evidence of a prescription alone. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Witness | particular service | particular service | pass → fail |
| Basis | official direction | official direction | pass (unchanged) |

**Why these senses matter**

- Witness · [local service practice](../../tables/entries/liturgical-rubric.md) — The register and observer identify this service.
- Basis · [institutional account](../../tables/entries/lived-religion.md) — The guide identifies which prescribed practice is at issue.
- Context · [congregational report](../../tables/entries/communion-cup.md) — An observed use of a ritual element is a different question from its authorization.

**Initial reading** · Report the local evidence and the official direction separately.

**Change one input** · The register and observer material prove to be from a different parish. The guide is the only applicable source.

**Setting of the evidence** · particular service → general instruction alone. All other check inputs stay fixed.

**Revised reading** · Describe the instruction and leave actual performance open.

Trace `parish-practice-initial` (complete) → `parish-practice-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
