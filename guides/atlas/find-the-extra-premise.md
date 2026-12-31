# What would make this stronger interpretation follow?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `find-the-extra-premise`

**For whom** · A reader marking the step from a reported disagreement to an explanation of it.

State the starting observation as narrowly as possible. Identify the premise that would connect it to the proposed interpretation. Check the record for that connection and leave other explanations visible.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Starting point | Observation on record | matches | Observation the reasoning starts from | — |
| Bridge | Additional support in the account | covers every item in | Support required for the proposed step | — |

**Where to stop** · Finding support for an interpretation does not establish a theory in general. Failure to find support is compatible with the interpretation turning out to be true.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the bell itself put the members under a duty to vote?](#club-bell)

## Same window

**Does the record support an explanation in terms of identity prejudice?**

A panel treats one detailed report as worthless while accepting a matching report from a witness at the same window with comparable access. A panel note attributes the dismissal to a stereotype about the first witness's social group.

| Competing reading | Initially | After the change |
|---|---|---|
| There is evidence for a prejudicial credibility deficit. | selected | rejected |
| The file establishes unequal weight without evidence of that connection. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Starting point | unwarranted discount | unwarranted discount | pass (unchanged) |
| Bridge | comparable reports, prejudicial reason | comparable reports, prejudicial reason | pass → fail |

**Why these senses matter**

- Starting point · [credibility deficit](../../tables/entries/testimonial-injustice.md) — The stipulated comparison holds access and report quality fixed.
- Bridge · [prejudice link](../../tables/entries/testimonial-injustice.md) — The comparison supports a deficit. The note connects the deficit to prejudice.
- Context · [credibility](../../tables/entries/trust-credibility-reputation-legitimacy-reliance.md) — Credibility is an assessment of a source. It can diverge from what the evidence warrants.

**Initial reading** · Both parts of this interpretation have support in the file.

**Change one input** · The note belongs to a different hearing. No other account records why these reports received different weight.

**Additional support in the account** · comparable reports, prejudicial reason → comparable reports. All other check inputs stay fixed.

**Revised reading** · The shortfall remains. Its explanation is now open.

Trace `same-window-initial` (complete) → `same-window-revised` (incomplete).

## Priority in line

**Does the writer endorse a framework-relative view of moral correctness?**

The writer describes two opposed judgments about priority and identifies the communities' different standards. The text gives no verdict on what makes a judgment correct.

| Competing reading | Initially | After the change |
|---|---|---|
| The writer endorses relative correctness. | rejected | selected |
| The text reports diversity without that further commitment. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Starting point | different duties affirmed | different duties affirmed | pass (unchanged) |
| Bridge | community standards | community standards, truth depends on standards | fail → pass |

**Why these senses matter**

- Starting point · [moral variation](../../tables/entries/moral-relativism.md) — The disagreement concerns what people owe one another.
- Bridge · [relative correctness](../../tables/entries/moral-relativism.md) — An attribution of relativism needs more than distinct standards of conduct.
- Context · [substantive disagreement](../../tables/entries/conceptual-dispute.md) — A substantive disagreement can persist even when everyone understands the terms.

**Initial reading** · The report does not commit its author on the truth of either judgment.

**Change one input** · A concluding paragraph explicitly argues that each judgment is true only in relation to the relevant community's standards.

**Additional support in the account** · community standards → community standards, truth depends on standards. All other check inputs stay fixed.

**Revised reading** · The additional thesis licenses this attribution. Nothing yet follows about a policy of tolerance.

Trace `priority-in-line-initial` (incomplete) → `priority-in-line-revised` (complete).

## Empty house

**Is a booking interpretation supported for the visitor's word full?**

The visitor describes an empty auditorium as full. Other remarks consistently concern reservations. The booking record for this performance cannot be read.

| Competing reading | Initially | After the change |
|---|---|---|
| The reading fits both wider usage and the specific booking situation. | unresolved | selected |
| The reading conflicts with evidence from this performance. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Starting point | empty auditorium called full | empty auditorium called full | pass (unchanged) |
| Bridge | **unknown** | consistent usage, all seats reserved | unresolved → pass |

**Why these senses matter**

- Starting point · [interpretation puzzle](../../tables/entries/interpretive-charity.md) — The apparent puzzle is a mismatch with visible occupancy.
- Bridge · [coherence constraint](../../tables/entries/interpretive-charity.md) — The other remarks fit. Whether the specific situation fits remains unknown.
- Context · [use context](../../tables/entries/meaning-reference-interpretation-use.md) — Which activity the speakers were discussing bears on the word's meaning.

**Initial reading** · The wider pattern suggests the interpretation. A check against this event is still open.

**Change one input** · A legible booking sheet confirms every seat was reserved at the time of the remark.

**Additional support in the account** · **unknown** → consistent usage, all seats reserved. All other check inputs stay fixed.

**Revised reading** · The proposed reading fits this occurrence and the wider pattern. A different explanation could still fit.

Trace `empty-house-initial` (incomplete) → `empty-house-revised` (complete).

## Club bell

**Does the bell itself put the members under a duty to vote?**

Members usually vote when a bell rings. A club handbook says that ringing the bell counts as opening the ballot. It says nothing about whether members must vote.

| Competing reading | Initially | After the change |
|---|---|---|
| The rules require members to vote after the bell. | rejected | selected |
| The rules only establish that voting has opened. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Starting point | vote after bell | vote after bell | pass (unchanged) |
| Bridge | opens ballot | opens ballot, participation required | fail → pass |

**Why these senses matter**

- Starting point · [obligation](../../tables/entries/governance-obligation-compliance.md) — The members' response is a regular practice.
- Bridge · [constitutive norm](../../tables/entries/institution-constitutive-regulative-social-object-status-function-reified-relationship.md) — A rule establishing a ballot can leave participation optional.
- Context · [relativist inference](../../tables/entries/moral-relativism.md) — An observed practice needs a further premise to establish an obligation.

**Initial reading** · The handbook identifies the opening act without establishing a duty to vote.

**Change one input** · A second clause directs every member present to cast a vote whenever the ballot opens.

**Additional support in the account** · opens ballot → opens ballot, participation required. All other check inputs stay fixed.

**Revised reading** · The two clauses together support a duty for those present under this club's rules.

Trace `club-bell-initial` (incomplete) → `club-bell-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
