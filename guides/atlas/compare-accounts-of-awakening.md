# How far can a claim about awakening travel between accounts?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-accounts-of-awakening`

**For whom** · A student comparing a path, an experience or a lineage in Buddhist texts.

Name the source and identify the kind of claim it makes. Check what the comparison would require of each side. Distinguish an analogy, a teaching within one account and an independently documented history.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Claim | Level of the proposed description | matches | Level the record can address | — |
| Markers | Relevant features documented | covers every item in | Features needed for this comparison | — |

**Where to stop** · The exercise compares descriptions. It cannot adjudicate a practitioner’s attainment, rank communities or certify an uninterrupted historical lineage.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Lay entry

**Can the study note use this passage to illustrate lay stream entry?**

The passage describes a householder, names training rules and confidence, and identifies the attainment as stream entry. The note limits its claim to that stage.

| Competing reading | Initially | After the change |
|---|---|---|
| The note stays within the passage. | selected | rejected |
| The note extends the passage to completion of the path. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | stream entry | stream entry | pass → fail |
| Markers | householder, training, confidence | householder, training, confidence | pass (unchanged) |

**Why these senses matter**

- Claim · [attainment stage](../../tables/entries/householder-path.md) — The text and the note specify the same stage.
- Markers · [training commitment](../../tables/entries/householder-path.md) — The features connect the practice to a lay setting.
- Context · [rule of life](../../tables/entries/vocation-rule-of-life.md) — A rule of life can be relevant to training without proving attainment by itself.

**Initial reading** · Keep the example at the stage the discourse names.

**Change one input** · The heading is changed to promise completed liberation while keeping every attachment intact.

**Level of the proposed description** · stream entry → final liberation with unchanged attachments. All other check inputs stay fixed.

**Revised reading** · The passage gives no basis for that promise. Restore the more limited heading.

Trace `lay-entry-initial` (complete) → `lay-entry-revised` (incomplete).

## Zen comparison

**Can this chart support its proposed comparison?**

The chart describes a significant realization and continuing practice on both sides. It gives the Pali criteria on one side and a Zen account of seeing one’s nature on the other.

| Competing reading | Initially | After the change |
|---|---|---|
| The chart states a defensible analogy. | selected | rejected |
| The chart claims an equivalence it has not established. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | analogy | analogy | pass → fail |
| Markers | realization on both sides, further practice on both sides | realization on both sides, further practice on both sides | pass (unchanged) |

**Why these senses matter**

- Claim · [equivalence demand](../../tables/entries/awakening-comparison.md) — The heading limits the relation to a shared function.
- Markers · [practice continuation](../../tables/entries/awakening-comparison.md) — The two common features are documented separately.
- Context · [participant classification](../../tables/entries/religious-borrowing.md) — The terms communities use to classify a practice can differ from an outside comparison.

**Initial reading** · The chart works as a limited comparison.

**Change one input** · A new caption asserts that the terms certify the very same stage in both systems.

**Level of the proposed description** · analogy → identical stage under both systems. All other check inputs stay fixed.

**Revised reading** · The stronger claim lacks a correspondence between the two sets of criteria.

Trace `zen-comparison-initial` (complete) → `zen-comparison-revised` (incomplete).

## Earlier assembly

**Does the source support the label about an earlier community?**

A display paraphrases the discourse on Vipassī’s teaching and assembly. Its heading identifies this as a story in DN 14. The file includes no independent chain of transmission.

| Competing reading | Initially | After the change |
|---|---|---|
| The label describes an assembly within the narrative. | selected | rejected |
| The label asserts a continuous institution down to today. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | narrative report | narrative report | pass → fail |
| Markers | named teacher, disciples, teaching | named teacher, disciples, teaching | pass (unchanged) |

**Why these senses matter**

- Claim · [lineage continuity](../../tables/entries/previous-buddhas.md) — The heading limits the claim to the discourse.
- Markers · [earlier assembly](../../tables/entries/previous-buddhas.md) — The passage supplies a teacher and a community receiving instruction.
- Context · [scriptural standing](../../tables/entries/scripture-canon.md) — A text’s standing within a tradition helps explain why it is consulted.

**Initial reading** · The account supports the display as worded.

**Change one input** · A new caption calls the gathering the first documented link in an unbroken modern organization.

**Level of the proposed description** · narrative report → uninterrupted institutional history. All other check inputs stay fixed.

**Revised reading** · The additional historical claim exceeds the narrative record.

Trace `earlier-assembly-initial` (complete) → `earlier-assembly-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
