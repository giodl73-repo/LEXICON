# Does the documented permission cover this use?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `trace-permission`

**For whom** · An archivist reviewing an exhibition checklist.

Name the object, the requested use and the person or document supplying authority. Match the evidence to that scope. List the conditions of this permission and check the record against each one.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Scope | Scope or identity shown | matches | Scope or identity required | — |
| Terms | Conditions documented as met | covers every item in | Conditions in the stated route | — |

**Where to stop** · This exercise checks one documented route. It leaves other rights, exceptions and independent permissions open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Mural card

**Does the mural grant cover the printed postcard?**

The exercise file identifies a grant for wall labels only. A proposed postcard carries the required credit and archive number.

| Competing reading | Initially | After the change |
|---|---|---|
| The postcard fits this permission. | rejected | selected |
| The permission covers a different medium. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | wall label | postcard | fail → pass |
| Terms | credit, archive number | credit, archive number | pass (unchanged) |

**Why these senses matter**

- Scope · [licensed act](../../tables/entries/copyright-license.md) — The licensed act is reproduction on a specific item.
- Terms · [license condition](../../tables/entries/copyright-license.md) — The artwork file calls for both identifiers.
- Context · [deontic permission](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — The claim concerns authorization for one use.

**Initial reading** · The credit is complete. This grant does not cover the postcard.

**Change one input** · The rights holder supplies the separate postcard grant with the same conditions.

**Scope or identity shown** · wall label → postcard. All other check inputs stay fixed.

**Revised reading** · The documented postcard use passes these checks. The result is limited to the granted edition.

Trace `mural-card-initial` (incomplete) → `mural-card-revised` (complete).

## Cropped plan

**Does this caption pass the archive's CC BY 4.0 checklist?**

For a cropped plan the archive requires the supplied credit block, license link and change note. The file identifies CC BY 4.0. The caption contains all three.

| Competing reading | Initially | After the change |
|---|---|---|
| The caption meets this checklist. | selected | rejected |
| The crop might be undisclosed. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | CC BY 4.0 | CC BY 4.0 | pass (unchanged) |
| Terms | credit block, license link, crop note | credit block, license link, crop note | pass → fail |

**Why these senses matter**

- Scope · [license designation](../../tables/entries/creative-commons-attribution.md) — The archive record fixes the version being tested.
- Terms · [modification notice](../../tables/entries/creative-commons-attribution.md) — The change must remain visible to the reader of this caption.
- Context · [document edition](../../tables/entries/document-revision-lineage.md) — The credit must identify the source edition used for the cropped plan.

**Initial reading** · Approve this caption for the stated checklist.

**Change one input** · The typeset proof drops the final line describing the crop.

**Conditions documented as met** · credit block, license link, crop note → credit block, license link. All other check inputs stay fixed.

**Revised reading** · Restore the change note before approval. The other two fields remain present.

Trace `cropped-plan-initial` (complete) → `cropped-plan-revised` (incomplete).

## Box twelve

**Can the visitor consult box twelve today?**

A folder exception covers box twelve. The reading room requires a review release and visitor registration for this box. The register shows registration and a scheduled review.

| Competing reading | Initially | After the change |
|---|---|---|
| The visitor has satisfied the consultation rule. | rejected | selected |
| The release may still be outstanding. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | box twelve | box twelve | pass (unchanged) |
| Terms | registration, review scheduled | registration, review release | fail → pass |

**Why these senses matter**

- Scope · [restricted unit](../../tables/entries/archival-access-restriction.md) — The folder note is more specific than the collection heading.
- Terms · [opening event](../../tables/entries/archival-access-restriction.md) — Scheduling alone leaves the release outstanding.
- Context · [confidentiality](../../tables/entries/privacy-confidentiality-secrecy-anonymity-disclosure.md) — The restriction implements a promise concerning correspondence.

**Initial reading** · Withhold clearance on this evidence and consult the decision file.

**Change one input** · The file contains a signed release for this box effective today.

**Conditions documented as met** · registration, review scheduled → registration, review release. All other check inputs stay fixed.

**Revised reading** · The visitor passes the consultation rule. Permission to reproduce letters remains a separate inquiry.

Trace `box-twelve-initial` (incomplete) → `box-twelve-revised` (complete).

## Scan export

**Can the portal show the grant as covering the scan?**

The portal demands a grant for the scan plus a license link and credit block. The export labels the licensed object as catalog text. The supporting fields did not load.

| Competing reading | Initially | After the change |
|---|---|---|
| Reuse of the scan is documented. | rejected | rejected |
| Only the catalog description appears to be licensed. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | catalog text | scan | fail (unchanged) |
| Terms | **unknown** | license link, credit block | unresolved → pass |

**Why these senses matter**

- Scope · [rights subject](../../tables/entries/rights-metadata.md) — The licensed object determines the reach of the permission.
- Terms · [permission link](../../tables/entries/rights-metadata.md) — The supporting terms are unavailable in this export.
- Context · [field](../../tables/entries/information-data-signal-noise.md) — The same column can carry values for different objects.

**Initial reading** · Do not display a scan grant on the strength of the text field.

**Change one input** · The missing fields load with a complete credit and license for catalog text.

**Conditions documented as met** · **unknown** → license link, credit block. All other check inputs stay fixed.

**Revised reading** · The added information documents the text permission. The scan still lacks this grant.

Trace `scan-export-initial` (incomplete) → `scan-export-revised` (incomplete).

## Guest curator

**May the registrar share a closed inventory with this guest?**

A fictional archive permits a named guest to see the inventory after an identity check and recorded confidentiality undertaking. The identity desk confirms the guest. A signed undertaking is recorded.

| Competing reading | Initially | After the change |
|---|---|---|
| The named guest can receive the inventory. | selected | rejected |
| The undertaking might cover another disclosure. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | named guest | named guest | pass (unchanged) |
| Terms | identity check, inventory undertaking | identity check, inventory undertaking | pass → fail |

**Why these senses matter**

- Scope · [authentication](../../tables/entries/authentication-threat-attack-defense-security-control.md) — The identity desk connects the visitor to the named person.
- Terms · [confidentiality](../../tables/entries/privacy-confidentiality-secrecy-anonymity-disclosure.md) — The promise must cover this particular disclosure.
- Context · [eligible researcher](../../tables/entries/archival-access-restriction.md) — The exception is personal and does not open the collection to everyone.

**Initial reading** · Release the inventory to the named guest under this procedure.

**Change one input** · The registrar finds the signed form covers photographs alone.

**Conditions documented as met** · identity check, inventory undertaking → identity check, photograph undertaking. All other check inputs stay fixed.

**Revised reading** · The visitor's identity remains established. Request the inventory undertaking before disclosure.

Trace `guest-curator-initial` (complete) → `guest-curator-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
