# Which step has actually finished?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `verify-the-endpoint`

**For whom** · A reader reconciling two service records before reporting completion.

Link the records using a stable episode key. Name the event that counts as completion for this question. Check that the event log contains it for this episode, keeping invitations, attempts, acknowledgments and outcomes separate.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Episode | Episode in the event record | matches | Episode in the claim | — |
| Event | Events documented | includes | Completion event | — |

**Where to stop** · A matching event establishes a recorded milestone only. A missing event in a partial log cannot establish nonparticipation. The examples concern record interpretation only.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Positive screen

**Can the audit count this screening result as a confirmed case?**

A training register shows a positive flag and a follow-up invitation under episode S7. The audit rule counts only a separately recorded positive confirmation.

| Competing reading | Initially | After the change |
|---|---|---|
| The available evidence meets the audit’s confirmation rule. | rejected | selected |
| The register shows a referral pathway with confirmation still open. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Episode | S7 | S7 | pass (unchanged) |
| Event | screen flag, invitation | positive confirmation | fail → pass |

**Why these senses matter**

- Episode · [screening population](../../tables/entries/screening-confirmation.md) — The row belongs to the screened cohort and episode.
- Event · [diagnostic confirmation](../../tables/entries/screening-confirmation.md) — A flag and an invitation are earlier events.

**Initial reading** · Keep S7 in the screen-positive count. Check for a separate result before counting confirmation.

**Change one input** · The follow-up file adds a positive confirmation for S7 under the stated audit rule.

**Events documented** · screen flag, invitation → screen flag, invitation, positive confirmation. All other check inputs stay fixed.

**Revised reading** · The linked result supports inclusion in the confirmed count. Keep one episode even though there are now three events.

Trace `positive-screen-initial` (incomplete) → `positive-screen-revised` (complete).

## Handoff inbox

**Has the receiving team accepted this handoff?**

The sender’s export records receipt of a referral under H18. A separate acceptance line names H81. The receiving team uses a distinct acknowledgment for accepting responsibility.

| Competing reading | Initially | After the change |
|---|---|---|
| The similar identifiers reflect a harmless transcription error. | retained-option | selected |
| The team accepted a different referral. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Episode | H81 | H18 | fail → pass |
| Event | acceptance | acceptance | pass (unchanged) |

**Why these senses matter**

- Episode · [referral receipt](../../tables/entries/care-handoff.md) — Resolve the key before joining the two messages.
- Event · [responsibility acceptance](../../tables/entries/care-handoff.md) — Acceptance would meet the criterion on the right file.
- Context · [care continuity](../../tables/entries/care-health-service-provider-recipient-pathway-continuity.md) — A handoff needs evidence that the receiving responsibility continues across the team boundary.

**Initial reading** · Receipt is visible for H18. Verify the identifier with the issuing log before joining the acceptance.

**Change one input** · A corrected export links the signed acceptance to H18.

**Episode in the event record** · H81 → H18. All other check inputs stay fixed.

**Revised reading** · Count acceptance for H18. It does not establish that the referral is closed.

Trace `handoff-inbox-initial` (incomplete) → `handoff-inbox-revised` (complete).

## Fee credit

**Did an approved applicant actually use the travel credit?**

The April award under P9 appears on the eligibility portal. The transport operator’s transaction feed is missing. A service desk reports that some approved applicants could not reach the collection point.

| Competing reading | Initially | After the change |
|---|---|---|
| An approval alone counts as realized use. | rejected | rejected |
| This credit expired without a qualifying trip. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Episode | P9 | P9 | pass (unchanged) |
| Event | **unknown** | completed trip | unresolved → fail |

**Why these senses matter**

- Episode · [award decision](../../tables/entries/program-take-up.md) — The decision is linked to the applicant’s award.
- Event · [realized access](../../tables/entries/effective-access.md) — Usage requires a linked boarding transaction.
- Context · [benefit receipt](../../tables/entries/program-take-up.md) — An award and receipt of the intended benefit can occur on different dates.
- Context · [policy implementation](../../tables/entries/public-policy-program-service-regulation-implementation.md) — The operator’s record tests what happened in delivery beyond what the award announced.

**Initial reading** · Count the award. Request the operator record before reporting a trip.

**Change one input** · The complete transaction log shows issue and expiry without boarding for P9.

**Events documented** · **unknown** → issued, expired unused. All other check inputs stay fixed.

**Revised reading** · The linked log rules out use of this credit. It does not establish why the applicant did not travel.

Trace `fee-credit-initial` (incomplete) → `fee-credit-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
