# Who could change the outcome?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `follow-the-decision`

**For whom** · A reader following a recommendation through a public decision.

Separate the person heard, the body empowered to choose and the body that made the recorded change. Trace the proposed action into the reasons or vote at the stage that can alter the result.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Power | Powers of the actor | includes | Power being attributed | — |
| Action | Recorded action at that stage | matches | Action needed to support the claim | — |

**Where to stop** · The record can establish a route to a particular decision. Power, influence, competence and improper control call for different evidence. The examples use fictional procedures.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Bus vote

**Did riders decide to move the last bus forward?**

A riders’ panel voted for an earlier departure and the board later recorded the same time. The panel charter allows it to recommend timetables. Both minutes record the same vote.

| Competing reading | Initially | After the change |
|---|---|---|
| The riders decided the timetable. | rejected | selected |
| The final choice belonged to the board. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Power | recommend | adopt | fail → pass |
| Action | earlier departure | earlier departure | pass (unchanged) |

**Why these senses matter**

- Power · [shared decision power](../../tables/entries/public-consultation.md) — A vote can express advice even if unanimous.
- Action · [feedback record](../../tables/entries/public-consultation.md) — The changes match, whatever the distribution of authority.
- Context · [political delegation](../../tables/entries/political-representation-constituency-mandate-delegation-election.md) — A grant of final decision power changes the significance of an otherwise identical vote.

**Initial reading** · Credit the recorded recommendation. Read the delegation clause before describing the riders as decision makers.

**Change one input** · An operative charter amendment delegates final adoption to the panel. The board only enters its decision.

**Powers of the actor** · recommend → recommend, adopt. All other check inputs stay fixed.

**Revised reading** · Under the amendment, the panel could decide and did so. The board’s duplicate entry no longer indicates a second decision.

Trace `bus-vote-initial` (incomplete) → `bus-vote-revised` (complete).

## Temporary hearing

**Did moving a hearing also transfer the dispute to a different decision maker?**

The district panel can transfer files. When its hall closed, a notice changed the hearing room. The same panel remained on the letterhead.

| Competing reading | Initially | After the change |
|---|---|---|
| The change also reassigns the dispute to another panel. | rejected | selected |
| The hearing changed rooms while the original assignment survived. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Power | move hearing, transfer file | transfer file | pass (unchanged) |
| Action | room change | file reassignment | fail → pass |

**Why these senses matter**

- Power · [delegated competence](../../tables/entries/administrative-discretion.md) — Competence alone leaves the exercise of power open.
- Action · [venue transfer](../../tables/entries/jurisdiction-venue.md) — The operative line controls the assignment.

**Initial reading** · Describe only the change of room until the assignment record is found.

**Change one input** · The full notice assigns the file to the neighboring panel from the hearing date.

**Recorded action at that stage** · room change → file reassignment. All other check inputs stay fixed.

**Revised reading** · The full notice now supports reassignment. It says nothing about whether the underlying subject falls within the receiving panel’s powers.

Trace `temporary-hearing-initial` (incomplete) → `temporary-hearing-revised` (complete).

## Industry brief

**Did the commission use the suppliers’ draft to set its testing interval?**

Suppliers had repeated private meetings with the commission. The commission may set the interval, and its final number matches a trade brief. The reasons page is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The trade brief supplied the estimate the commission relied on. | retained-option | selected |
| Commissioners arrived at the same number using their own survey. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Power | set interval | set interval | pass (unchanged) |
| Action | **unknown** | reliance on trade brief | unresolved → pass |

**Why these senses matter**

- Power · [regulatory mandate](../../tables/entries/regulatory-capture.md) — The commission is the relevant decision point.
- Action · [information dependence](../../tables/entries/regulatory-capture.md) — The reasons must connect access to the choice.
- Context · [competing public rationale](../../tables/entries/regulatory-capture.md) — A technically better estimate could justify reliance despite privileged access.
- Context · [political influence](../../tables/entries/political-power-authority-legitimacy-influence-coercion.md) — A private meeting creates an opportunity for influence. The reasons record tests whether it affected this choice.

**Initial reading** · The meeting log shows access. Seek the comparative reasons before attributing reliance.

**Change one input** · The recovered reasons adopt the brief’s estimate and explicitly set aside the survey.

**Recorded action at that stage** · **unknown** → reliance on trade brief. All other check inputs stay fixed.

**Revised reading** · The reasons establish reliance on this brief. A capture claim would also need a mechanism and evidence against a credible public-interest explanation.

Trace `industry-brief-initial` (incomplete) → `industry-brief-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
