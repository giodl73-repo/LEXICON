# What would show that the service obligation was carried through?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `confirm-service-continuity`

**For whom** · A service owner examining the ticket, the shift log and the user's experience.

Follow one request through the record. Match the service or case identifier to the obligation under review. Check the events needed for the particular claim, separating restoration, transfer of responsibility and completion of the prescribed process.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Instance | Service or case traced | matches | Service or case claimed | — |
| Chain | Events confirmed | covers every item in | Events needed for this conclusion | — |

**Where to stop** · The exercise establishes only what the supplied record can support. A closed ticket cannot by itself establish recovery, a satisfied user or uninterrupted service.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Lost seat

**Did the archive resolve the visitor's missing reservation?**

The exercise requires the original request, a working service and confirmation of the replacement seat. The portal has restarted and the ticket names request K6. The replacement is still a proposal.

| Competing reading | Initially | After the change |
|---|---|---|
| The service has recovered for this visitor. | rejected | selected |
| The portal works but the seat is unconfirmed. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Instance | request K6 | request K6 | pass (unchanged) |
| Chain | portal working | portal working, seat confirmed | fail → pass |

**Why these senses matter**

- Instance · [service failure](../../tables/entries/service-recovery.md) — The complaint is about one visitor's reservation.
- Chain · [recovery confirmation](../../tables/entries/service-recovery.md) — The visitor needs a particular outcome in addition to general availability.
- Context · [service disruption](../../tables/entries/infrastructure-service.md) — The original disruption affected a shared service.

**Initial reading** · Report the restart and keep the visitor's request open.

**Change one input** · The visitor confirms receipt of a replacement reservation tied to K6.

**Events confirmed** · portal working → portal working, seat confirmed. All other check inputs stay fixed.

**Revised reading** · The documented remedy meets this recovery check. It leaves the cause of the outage open.

Trace `lost-seat-initial` (incomplete) → `lost-seat-revised` (complete).

## Blue shift

**Did the evening desk accept the rebooking task?**

The handoff rule requires a pending action and acceptance by the evening desk. The record for K6 lists the action and an acknowledgment attributed to that desk.

| Competing reading | Initially | After the change |
|---|---|---|
| Responsibility moved to the evening desk. | selected | rejected |
| The log may show delivery alone. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Instance | evening desk K6 | evening desk K6 | pass (unchanged) |
| Chain | pending action, desk accepts | pending action, desk accepts | pass → fail |

**Why these senses matter**

- Instance · [incoming owner](../../tables/entries/operational-handoff.md) — The named receiver and request must match.
- Chain · [handoff acceptance](../../tables/entries/operational-handoff.md) — Acceptance changes responsibility under the stated rule.
- Context · [acknowledgment](../../tables/entries/interaction-request-response-correlation.md) — The relevant acknowledgment concerns assumption of the task.

**Initial reading** · Treat the handoff as effective. The seat is still to be rebooked.

**Change one input** · A log correction identifies the acknowledgment as an automatic receipt without any desk acceptance.

**Events confirmed** · pending action, desk accepts → pending action, delivery receipt. All other check inputs stay fixed.

**Revised reading** · The message arrived. Under this rule the original desk retains responsibility until acceptance.

Trace `blue-shift-initial` (complete) → `blue-shift-revised` (incomplete).

## Closed too soon

**Does the K6 trace conform to the closure rule?**

The model requires an acceptance event and confirmation before closure. All three events are present on K6. The log shows confirmation after closure and no authorized exception.

| Competing reading | Initially | After the change |
|---|---|---|
| The trace follows the required path. | rejected | unresolved |
| The correct events occur in the wrong order. | selected | unresolved |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Instance | K6 | K6 | pass → fail |
| Chain | acceptance, closure, late confirmation | acceptance, closure, confirmation before closure | fail (unchanged) |

**Why these senses matter**

- Instance · [process instance](../../tables/entries/process-conformance.md) — The log must describe the same process instance.
- Chain · [permitted sequence](../../tables/entries/process-conformance.md) — The ordering requirement must be established as well as event presence.
- Context · [transition](../../tables/entries/state-event-transition-process-lifecycle.md) — Closure is the transition constrained by confirmation.

**Initial reading** · Flag the recorded order as a deviation under this model.

**Change one input** · The import audit shows the entire event sequence belongs to K9.

**Service or case traced** · K6 → K9. All other check inputs stay fixed.

**Revised reading** · The observed deviation concerns another case. Recover the K6 trace before assessing its conformance.

Trace `closed-too-soon-initial` (incomplete) → `closed-too-soon-revised` (incomplete).

## Booking reply

**Does a successful reply prove the booking service met its contract for this request?**

The contract requires a confirmed allocation and a reply referring to the same request. The service log for K6 contains a reply and lacks a matching allocation record.

| Competing reading | Initially | After the change |
|---|---|---|
| The contract is fulfilled for K6. | unresolved | selected |
| The reply may acknowledge a request still awaiting allocation. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Instance | booking service K6 | booking service K6 | pass (unchanged) |
| Chain | reply | reply, allocation | fail → pass |

**Why these senses matter**

- Instance · [service](../../tables/entries/software-module-service-resource.md) — The obligation belongs to the service handling the named booking.
- Chain · [contract](../../tables/entries/software-transaction-message-contract.md) — The contract specifies both a response and a confirmed reservation.
- Context · [individual redress](../../tables/entries/service-recovery.md) — The visitor's actual remedy depends on the booking, beyond the message.

**Initial reading** · Keep the contract outcome unresolved on this record.

**Change one input** · A confirmed allocation tied to K6 is located in the service record alongside the reply.

**Events confirmed** · reply → reply, allocation. All other check inputs stay fixed.

**Revised reading** · The supplied events meet the stated contract. Check whether the visitor could use the seat separately.

Trace `booking-reply-initial` (incomplete) → `booking-reply-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
