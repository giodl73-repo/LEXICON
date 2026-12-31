# What did the respondent actually report?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `ask-what-was-reported`

**For whom** · A researcher preparing a caption for a survey or interview.

Identify the kind of statement being summarized. Compare the reporting unit and the recorded qualifications with the caption. Keep a participant's words distinct from an observer's interpretation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Statement | Kind of statement supplied | matches | Kind of statement claimed | — |
| Limits | Qualifications retained | covers every item in | Qualifications needed | — |

**Where to stop** · A survey item or interview excerpt is bounded by its question and setting. Leave a person's other affiliations, inner commitments and judgments open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can a visitor count support the statement that the neighborhood feels welcome?](#hall-visit)
- [Did the volunteer report regret about the duty left undone?](#two-promises)

## Two boxes

**Does the table document people choosing two religious labels?**

The respondents describe themselves. The printed table counts selections by category and gives the sample size. The questionnaire allowed multiple responses. The report lacks paired answers.

| Competing reading | Initially | After the change |
|---|---|---|
| The table identifies dual selections. | rejected | selected |
| Category totals leave the overlap unknown. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Statement | self-report | self-report | pass (unchanged) |
| Limits | multiple allowed, sample size | multiple allowed, paired answers | fail → pass |

**Why these senses matter**

- Statement · [self identification](../../tables/entries/religious-identification.md) — These categories come from respondents.
- Limits · [response options](../../tables/entries/religious-identification.md) — Permitting two answers differs from observing two answers for one person.
- Context · [personal religiosity](../../tables/entries/secularization.md) — A category label cannot measure the strength of personal commitment.

**Initial reading** · The response rule allows overlap. Marginal totals alone leave its extent open.

**Change one input** · An anonymized cross-tabulation records the number selecting this exact pair.

**Qualifications retained** · multiple allowed, sample size → multiple allowed, sample size, paired answers. All other check inputs stay fixed.

**Revised reading** · The report can count the paired choices. It cannot infer formal membership in either group.

Trace `two-boxes-initial` (incomplete) → `two-boxes-revised` (complete).

## Kitchen light

**Can the exhibit attribute the morning light to the participant's own devotional practice?**

An interview identifies the speaker and describes a kitchen routine. The participant calls lighting the lamp a form of prayer.

| Competing reading | Initially | After the change |
|---|---|---|
| The description comes from the participant. | selected | rejected |
| The religious interpretation comes from the researcher alone. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Statement | participant account | participant account | pass → fail |
| Limits | speaker, kitchen routine | speaker, kitchen routine | pass (unchanged) |

**Why these senses matter**

- Statement · [participant meaning](../../tables/entries/lived-religion.md) — The caption explicitly attributes the meaning to the participant.
- Limits · [practice context](../../tables/entries/lived-religion.md) — Both the source and setting of the claim are identified.
- Context · [cultural practice](../../tables/entries/culture-subculture-heritage-tradition-cultural-practice.md) — A household action can have more than one meaning.

**Initial reading** · The interview supports a caption limited to that participant and routine.

**Change one input** · A transcript key identifies the phrase about prayer as a researcher's annotation. The participant described the lamp and kitchen only.

**Kind of statement supplied** · participant account → researcher's note. All other check inputs stay fixed.

**Revised reading** · Attribute the religious interpretation to the researcher. The participant's own interpretation is open.

Trace `kitchen-light-initial` (complete) → `kitchen-light-revised` (incomplete).

## Hall visit

**Can a visitor count support the statement that the neighborhood feels welcome?**

A community hall logs visits and identifies the neighborhood served. The survey caption claims a feeling of welcome among residents. Repeat visits and visitors from elsewhere are possible.

| Competing reading | Initially | After the change |
|---|---|---|
| The record directly measures the caption's claim. | rejected | rejected |
| The records cannot support a claim about residents as a group. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Statement | visits | reported welcome | fail → pass |
| Limits | service area | service area, resident sample | fail (unchanged) |

**Why these senses matter**

- Statement · [target construct](../../tables/entries/proxy-construct-validity.md) — The target is an experience, which a visit count cannot directly express.
- Limits · [social group](../../tables/entries/person-individual-social-actor-group-community-society.md) — A group-level statement needs observations tied to the group.
- Context · [researcher frame](../../tables/entries/lived-religion.md) — An observer's interpretation can differ from the explanation a participant supplies.

**Initial reading** · The count describes traffic at a hall without identifying the resident sample.

**Change one input** · A comment box now asks how welcome each visitor felt. The returns still omit residence.

**Kind of statement supplied** · visits → reported welcome. All other check inputs stay fixed.

**Revised reading** · The question matches the experience. The sample still cannot support a claim about the neighborhood.

Trace `hall-visit-initial` (incomplete) → `hall-visit-revised` (incomplete).

## Two promises

**Did the volunteer report regret about the duty left undone?**

An interview asks why the volunteer kept one of two conflicting promises. A note identifies the unfulfilled commitment. The volunteer also expresses regret and explains why the other duty came first.

| Competing reading | Initially | After the change |
|---|---|---|
| The account explicitly reports a remaining moral concern. | selected | rejected |
| The account gives a reason for acting without reporting regret. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Statement | expressed regret | expressed regret | pass → fail |
| Limits | choice reason, unfulfilled promise | choice reason, unfulfilled promise | pass (unchanged) |

**Why these senses matter**

- Statement · [moral remainder](../../tables/entries/moral-dilemma.md) — A reasoned choice can leave a concern about the other commitment.
- Limits · [rationale](../../tables/entries/motive-desire-intention-rationale.md) — The rationale concerns a decision between identified demands.
- Context · [participant meaning](../../tables/entries/lived-religion.md) — The participant's description is the basis for the attribution.

**Initial reading** · The explanation and explicit regret coexist in the account.

**Change one input** · A corrected transcript shows the interviewer suggested regret. The volunteer gave only the reason for choosing.

**Kind of statement supplied** · expressed regret → choice explanation. All other check inputs stay fixed.

**Revised reading** · The volunteer's rationale is recorded. Regret remains possible but cannot be attributed from this exchange.

Trace `two-promises-initial` (complete) → `two-promises-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
