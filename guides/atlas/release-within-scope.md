# Does this proposed disclosure fit the recorded release terms?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `release-within-scope`

**For whom** · An information steward reviewing a fictional archive or newsroom release.

Identify the permitted purpose, users and material. Verify the required authority or review under that local policy. Look for content or access conditions expressly outside its scope. If the record is incomplete, keep the release decision open.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Authority | Conditions supported by the record | covers every item in | Conditions required by policy | — |
| Limits | Features of the proposed release | shares nothing with | Features barred by the recorded terms | — |

**Where to stop** · The exercise checks selected conditions of fictional policies. Its result cannot establish legal compliance, guarantee confidentiality or authorize a real disclosure.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Age band

**Does the planning extract meet the museum's minimum-data rule?**

The museum asks only for age bands and totals, with a recorded planning purpose. The proposed extract includes both and retains exact dates of birth, which this policy excludes.

| Competing reading | Initially | After the change |
|---|---|---|
| The extract fits the planning rule. | rejected | selected |
| The file includes detail beyond the permitted need. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | planning purpose, age bands, totals | planning purpose, age bands, totals | pass (unchanged) |
| Limits | exact birth dates | exact birth dates, names | fail → pass |

**Why these senses matter**

- Authority · [collection purpose](../../tables/entries/data-minimization.md) — The stated use and required data are documented.
- Limits · [data granularity](../../tables/entries/data-minimization.md) — The policy excludes finer detail than the plan needs.
- Context · [variable documentation](../../tables/entries/dataset-documentation.md) — The field descriptions distinguish dates from grouped ages.

**Initial reading** · Remove the excluded detail before marking the planning check complete.

**Change one input** · The review copy now contains only the approved bands and aggregate totals.

**Features of the proposed release** · exact birth dates → bands and totals. All other check inputs stay fixed.

**Revised reading** · The content check passes. The separate disclosure review still applies.

Trace `age-band-initial` (incomplete) → `age-band-revised` (complete).

## Region review

**Does the release packet match the reviewed regional output?**

Local policy requires version-specific review and a utility note and excludes unreviewed attachments. The packet contains the approved regional table and its utility note without attachments.

| Competing reading | Initially | After the change |
|---|---|---|
| The packet matches the recorded clearance. | selected | rejected |
| An unreviewed appendix might exceed it. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | version review, utility note | version review, utility note | pass (unchanged) |
| Limits | none found | unreviewed appendix | pass → fail |

**Why these senses matter**

- Authority · [disclosure assessment](../../tables/entries/statistical-disclosure-control.md) — The packet documents review of this version.
- Limits · [release context](../../tables/entries/statistical-disclosure-control.md) — The full packet determines the release context.
- Context · [assessment](../../tables/entries/assurance-assessment-audit-certification.md) — The board assessed an identified output with a stated purpose.

**Initial reading** · The packet meets these specific conditions.

**Change one input** · The final packet adds a neighborhood appendix that was outside the recorded assessment.

**Features of the proposed release** · none found → unreviewed appendix. All other check inputs stay fixed.

**Revised reading** · Return the changed packet for review. The original table's assessment remains in its own file.

Trace `region-review-initial` (complete) → `region-review-revised` (incomplete).

## Restricted room

**Does the proposed work session fit the controlled access route?**

The local agreement requires an approved researcher and project and excludes use outside the designated room. The venue is the room. The project approval field was omitted from the scanned record.

| Competing reading | Initially | After the change |
|---|---|---|
| The session fits this route. | unresolved | selected |
| The project approval may be missing. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | **unknown** | researcher approved, project approved | unresolved → pass |
| Limits | designated room | outside room | pass (unchanged) |

**Why these senses matter**

- Authority · [approved purpose](../../tables/entries/data-access-tier.md) — Both person and purpose must be supported by the agreement.
- Limits · [access environment](../../tables/entries/data-access-tier.md) — The proposed venue matches the stated environment.
- Context · [authorization decision](../../tables/entries/access-permission-authorization-entitlement.md) — Eligibility alone is separate from approval for a project.

**Initial reading** · Keep access pending until the decision record is complete.

**Change one input** · The custodian confirms authorization of both the researcher and the specific project.

**Conditions supported by the record** · **unknown** → researcher approved, project approved. All other check inputs stay fixed.

**Revised reading** · The proposed session meets the stated terms. Any export still requires its own review.

Trace `restricted-room-initial` (incomplete) → `restricted-room-revised` (complete).

## Staff description

**Does the draft fit the newsroom's agreed attribution rule?**

The source permits a generic staff description. The exercise requires agreement and editorial approval, and bars a precise job title. The draft includes the title and the editor has not approved it.

| Competing reading | Initially | After the change |
|---|---|---|
| The attribution is ready under this rule. | rejected | rejected |
| The wording and approval both need attention. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | source agreement | source agreement, editor approval | fail (unchanged) |
| Limits | precise title | precise title, name | fail → pass |

**Why these senses matter**

- Authority · [editorial authorization](../../tables/entries/source-confidentiality.md) — The editor's decision is a separate condition.
- Limits · [attribution wording](../../tables/entries/source-confidentiality.md) — The agreed description is less specific.
- Context · [confidentiality](../../tables/entries/privacy-confidentiality-secrecy-anonymity-disclosure.md) — The promise limits what the newsroom can reveal.

**Initial reading** · Withhold this attribution on both grounds.

**Change one input** · The draft now uses the exact description the source agreed to.

**Features of the proposed release** · precise title → generic staff description. All other check inputs stay fixed.

**Revised reading** · The wording now fits. Editorial approval is still outstanding.

Trace `staff-description-initial` (incomplete) → `staff-description-revised` (incomplete).

## Registered visitor

**Does the visitor's verification cover the proposed disclosure?**

A visitor has confirmed identity and approval to see a summary. The exercise requires both records and bars disclosure of individual records. The packet contains only the summary.

| Competing reading | Initially | After the change |
|---|---|---|
| The visitor may see this packet under the recorded terms. | selected | rejected |
| The packet may exceed the disclosure scope. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Authority | identity verified, summary approval | identity verified, summary approval | pass (unchanged) |
| Limits | summary | individual records | pass → fail |

**Why these senses matter**

- Authority · [authentication](../../tables/entries/authentication-threat-attack-defense-security-control.md) — The confirmed identity must match the person receiving approval.
- Limits · [disclosure](../../tables/entries/privacy-confidentiality-secrecy-anonymity-disclosure.md) — The actual contents determine what is being disclosed.
- Context · [user eligibility](../../tables/entries/data-access-tier.md) — Access is granted to an identified visitor for this route.

**Initial reading** · The visitor and packet match the exercise rule.

**Change one input** · A final check finds an additional sheet of individual records in the packet.

**Features of the proposed release** · summary → summary, individual records. All other check inputs stay fixed.

**Revised reading** · Remove the extra sheet and review the packet again. Identity verification remains valid for the visitor.

Trace `registered-visitor-initial` (complete) → `registered-visitor-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
