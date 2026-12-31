# What movement belongs in this staffing report?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `staffing-events`

**For whom** · An operations analyst reconciling a roster with a job-opening dashboard.

Fix the reporting boundary and date. Match the unit in the event log to the requested measure. Inspect the transition record for the event that the measure counts and distinguish movements during the period from positions open on a date.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Boundary | Boundary of the reported event | matches | Boundary of the proposed measure | — |
| Event | Events or states shown | includes | Evidence needed to count | — |

**Where to stop** · The cases use local reporting definitions. A roster change alone cannot establish why someone moved, whether replacement was necessary or how difficult a vacancy was to fill.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Second branch

**Does a transfer out of the east branch count in company turnover?**

The company measure counts exits from the employer. The company roster records a transfer to the west branch with continuous employment.

| Competing reading | Initially | After the change |
|---|---|---|
| The move is a company separation. | rejected | selected |
| The employee changed sites within the company. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | whole employer | whole employer | pass (unchanged) |
| Event | site exit, internal transfer | employer exit | fail → pass |

**Why these senses matter**

- Boundary · [turnover boundary](../../tables/entries/employee-turnover.md) — The chart is for the full employer.
- Event · [separation event](../../tables/entries/employee-turnover.md) — An internal change leaves the employment spell intact.
- Context · [organization](../../tables/entries/organization-role-authority.md) — Both sites currently belong to one reporting organization.

**Initial reading** · Exclude the move from employer separations. Retain the branch exit.

**Change one input** · The receiving branch is shown to belong to a different employer and the original employment ends on transfer.

**Events or states shown** · site exit, internal transfer → site exit, employer exit. All other check inputs stay fixed.

**Revised reading** · Count the exit from the original employer. The reason for leaving is a separate classification.

Trace `second-branch-initial` (incomplete) → `second-branch-revised` (complete).

## New desk

**Can the transfer report classify Nia's move as a promotion?**

The employer records movement to another post. The reporting rule requires a higher grade within this employer. The appointment notice lists grade four after grade three.

| Competing reading | Initially | After the change |
|---|---|---|
| Nia has a qualifying promotion. | selected | rejected |
| The move may be lateral. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | same employer | same employer | pass (unchanged) |
| Event | new post, higher grade | higher grade | pass → fail |

**Why these senses matter**

- Boundary · [destination position](../../tables/entries/internal-mobility.md) — The destination post belongs to the original organization.
- Event · [promotion movement](../../tables/entries/internal-mobility.md) — The grade difference supplies the advancement criterion.
- Context · [position](../../tables/entries/organization-role-authority.md) — A position change has already been verified.

**Initial reading** · Classify the movement as a promotion under the local grade rule.

**Change one input** · The pay office corrects the destination to grade three and confirms the different post.

**Events or states shown** · new post, higher grade → new post, same grade. All other check inputs stay fixed.

**Revised reading** · Record lateral movement. The new assignment and continued employment remain on file.

Trace `new-desk-initial` (complete) → `new-desk-revised` (incomplete).

## Three adverts

**Is the curator post an opening in the month-end count?**

At month-end one unfilled post can start within the allowed period. The rule requires active outside recruitment, but the advertisement log has not been recovered.

| Competing reading | Initially | After the change |
|---|---|---|
| The post qualifies as an opening. | unresolved | selected |
| Recruitment may still be restricted to current staff. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | month end | month end | pass (unchanged) |
| Event | **unknown** | external recruitment | unresolved → pass |

**Why these senses matter**

- Boundary · [vacancy reference date](../../tables/entries/job-vacancy.md) — The position is assessed at the requested date.
- Event · [active recruitment](../../tables/entries/job-vacancy.md) — A recruitment record is needed independently of the budget.
- Context · [position](../../tables/entries/organization-role-authority.md) — The three possible listings would still concern one organizational position.

**Initial reading** · Leave the opening unresolved pending recruitment evidence.

**Change one input** · Three public listings are matched to the one active post at month-end.

**Events or states shown** · **unknown** → external recruitment. All other check inputs stay fixed.

**Revised reading** · Count one opening. The three listings are evidence of recruitment, not three separate jobs.

Trace `three-adverts-initial` (incomplete) → `three-adverts-revised` (complete).

## Service transfer

**Does the service roster show an effective reassignment of the vacant shift?**

The archive's scheduling service sends a change message. The roster counts only a completed assignment transaction in that service. The log names the scheduling service and shows a message alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The service filled the shift. | rejected | selected |
| The roster has only a request for a change. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | scheduling service | scheduling service | pass (unchanged) |
| Event | message sent | assignment completed | fail → pass |

**Why these senses matter**

- Boundary · [service](../../tables/entries/software-module-service-resource.md) — This service maintains the authoritative shift roster.
- Event · [transaction](../../tables/entries/software-transaction-message-contract.md) — The status requires a completed change in the roster.
- Context · [vacancy closure](../../tables/entries/job-vacancy.md) — A filled assignment is the event that closes this opening under the stated rule.

**Initial reading** · Leave the shift open in the confirmed roster.

**Change one input** · The service journal records the completed reassignment against the same shift.

**Events or states shown** · message sent → message sent, assignment completed. All other check inputs stay fixed.

**Revised reading** · Mark the roster assignment complete. Actual attendance remains unverified.

Trace `service-transfer-initial` (incomplete) → `service-transfer-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
