# Which standing has actually been granted?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `recognition-and-office`

**For whom** · A registrar comparing a personal history, a ceremony and an institution’s records.

Name the receiving institution and reconstruct its conditions for the specific status. Record each completed step once. Test whether recognition runs in the requested direction and whether the last required step occurred.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Recipient | Body issuing recognition | matches | Body whose decision is sought | — |
| Steps | Steps evidenced | covers every item in | Steps the body requires | — |

**Where to stop** · Apply each institution’s own rules only within the stated case. Silence on a roster may leave standing unknown. It says little about a participant’s sense of belonging.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Spring commitment

**On the midsummer count, did the diarist qualify as an enrolled member?**

The diarist describes a spring commitment. The association requires an entry ceremony and a register signature. A complete midsummer register records the ceremony alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The diarist completed enrollment by midsummer. | unresolved | selected |
| Personal commitment and recorded enrollment may have different dates. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Recipient | association | association | pass (unchanged) |
| Steps | ceremony | ceremony, signature | fail → pass |

**Why these senses matter**

- Recipient · [membership recognition](../../tables/entries/conversion-initiation.md) — Only this association sets the enrollment cutoff.
- Steps · [initiatory rite](../../tables/entries/conversion-initiation.md) — Check what the rite alone accomplishes.

**Initial reading** · Do not count a signed enrollment from the ceremony alone. Ask about alternate names without redating the commitment.

**Change one input** · A signed insert filed under a former name predates midsummer.

**Steps evidenced** · ceremony → ceremony, signature. All other check inputs stay fixed.

**Revised reading** · The insert establishes eligibility by midsummer. Spring still dates a separate personal change.

Trace `spring-commitment-initial` (incomplete) → `spring-commitment-revised` (complete).

## Visiting officiant

**May an ordained visitor preside in the host house?**

The visitor carries a commission that includes ordination and authority to preside. The seal belongs to the home house. The host requires its own commission.

| Competing reading | Initially | After the change |
|---|---|---|
| Ordination gives portable permission. | rejected | rejected |
| Permission is local even when formation is recognized elsewhere. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Recipient | home house | host house | fail → pass |
| Steps | ordination, commission | ordination, commission | pass (unchanged) |

**Why these senses matter**

- Recipient · [ritual authorization](../../tables/entries/ordination-office.md) — The place of exercise determines whose permission matters.
- Steps · [ordination](../../tables/entries/ordination-office.md) — The contents meet the two documentary requirements.
- Context · [authority](../../tables/entries/organization-role-authority.md) — Authority travels only as far as the host recognizes the commission.

**Initial reading** · The visitor has standing at home. Seek a host endorsement before assigning the local role.

**Change one input** · The host co-signs the same commission for this visit.

**Body issuing recognition** · home house → host house. All other check inputs stay fixed.

**Revised reading** · The co-signature fills the jurisdictional gap for this visit. It grants no permanent post.

Trace `visiting-officiant-initial` (incomplete) → `visiting-officiant-revised` (complete).

## One way recognition

**Do two communities now receive one another’s members?**

East has signed and announced a rule admitting members from West. Two West members have taken part. West’s own resolution is missing. Each community requires a signed rule and announcement.

| Competing reading | Initially | After the change |
|---|---|---|
| The communities have a reciprocal reception arrangement. | unresolved | selected |
| Reception may run in only one direction. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Recipient | East | West | fail → pass |
| Steps | signature, announcement | signature, announcement | pass (unchanged) |

**Why these senses matter**

- Recipient · [reciprocal recognition](../../tables/entries/communion-schism.md) — The open direction is reception by West.
- Steps · [religious communion](../../tables/entries/communion-schism.md) — The only evidenced package is complete for its issuer.

**Initial reading** · Record West-to-East reception only. Obtain the reverse instrument before claiming reciprocity.

**Change one input** · West supplies its own signed and announced rule in the reverse direction. East’s original record remains available.

**Body issuing recognition** · East → West. All other check inputs stay fixed.

**Revised reading** · The two instruments now support two-way reception under these terms. They leave other forms of cooperation open.

Trace `one-way-recognition-initial` (incomplete) → `one-way-recognition-revised` (complete).

## School equivalence

**Can an academy list a visiting craft certificate as locally recognized?**

The academy verified a diploma and a portfolio but the transfer register is incomplete. Its rules require a panel finding in addition to those two items.

| Competing reading | Initially | After the change |
|---|---|---|
| The portfolio and credential already amount to equivalence. | rejected | rejected |
| Verification establishes provenance while equivalence needs the receiving panel. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Recipient | academy | academy | pass (unchanged) |
| Steps | **unknown** | diploma, portfolio, panel finding | unresolved → pass |

**Why these senses matter**

- Recipient · [recognition decision](../../tables/entries/educational-credentials.md) — The academy decides recognition for its own course.
- Steps · [educational credential](../../tables/entries/educational-credentials.md) — An incomplete register leaves completion of the last step open.
- Context · [learning objective](../../tables/entries/education-instruction-curriculum-learning-objective-educational-assessment.md) — Credit for one course depends on the outcomes mapped to that course.

**Initial reading** · List the verified documents. Withhold the recognition label while the decision is missing.

**Change one input** · The panel supplies a finding granting credit for the introductory course.

**Steps evidenced** · **unknown** → diploma, portfolio, panel finding. All other check inputs stay fixed.

**Revised reading** · Record credit for the introductory course alone. The finding does not certify mastery of advanced material.

Trace `school-equivalence-initial` (incomplete) → `school-equivalence-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
