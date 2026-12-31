# What does the schedule tell us about the practice?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-rule-of-life`

**For whom** · A docent comparing a community rule with the daily records of one house.

Identify the practice named by the community. Compare the particular arrangement with its description. Separate a general model, a local schedule and an account of actual participation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Practice | Practice identified in the record | matches | Practice in the description | — |
| Evidence | Details documented | includes | Detail needed for the claim | — |

**Where to stop** · The stated sources are examples from particular Christian communities. The inquiry concerns documented arrangements and leaves personal experience and spiritual standing open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Did the museum name someone to carry out its weekly inventory duty?](#shared-steward)

## Guest week

**Does the record document weekly rotation in the guest house?**

The house describes hospitality as shared work. Its general rule mentions guests. An undated list names two hosts but gives no turns.

| Competing reading | Initially | After the change |
|---|---|---|
| The evidence shows weekly rotation. | rejected | selected |
| The evidence shows a duty without a rotation. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Practice | guest service | guest service | pass (unchanged) |
| Evidence | host names, rule | weekly roster | fail → pass |

**Why these senses matter**

- Practice · [common task](../../tables/entries/monastic-common-life.md) — The assignment must belong to the guest house.
- Evidence · [work rotation](../../tables/entries/monastic-common-life.md) — Named hosts alone do not establish the interval.
- Context · [rule of life](../../tables/entries/vocation-rule-of-life.md) — A rule of life can organize a practice without allocating each turn.

**Initial reading** · The documents support guest service. The frequency remains open.

**Change one input** · A dated house roster assigns different hosts for three successive weeks.

**Details documented** · host names, rule → host names, rule, weekly roster. All other check inputs stay fixed.

**Revised reading** · Rotation is documented for those weeks. Later practice needs its own record.

Trace `guest-week-initial` (incomplete) → `guest-week-revised` (complete).

## Dusk book

**Does this program document the named evening office?**

The schedule calls the service Vespers. Its page supplies the order the local catalog uses to distinguish the office from a meditation. A prayer circle meets afterward.

| Competing reading | Initially | After the change |
|---|---|---|
| The schedule documents the evening office. | selected | rejected |
| The heading belongs to an independent devotion. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Practice | Vespers | Vespers | pass → fail |
| Evidence | office order, late meeting | office order | pass (unchanged) |

**Why these senses matter**

- Practice · [office name](../../tables/entries/daily-office.md) — The catalog describes a named part of the cycle.
- Evidence · [office order](../../tables/entries/daily-office.md) — The form separates two services close in time.
- Context · [devotional address](../../tables/entries/prayer-devotional-address.md) — Prayerful address occurs in more than one gathering.

**Initial reading** · The heading and order agree in the program. Attendance is a separate matter.

**Change one input** · A revised heading identifies an independent devotion that borrows the office order.

**Practice identified in the record** · Vespers → independent devotion. All other check inputs stay fixed.

**Revised reading** · The borrowed pattern remains visible. The organizers identify a different gathering.

Trace `dusk-book-initial` (complete) → `dusk-book-revised` (incomplete).

## Home sequence

**Does the archive identify one retreat in daily life across the term?**

A brochure names a guided retreat in daily life. Its meeting sheets are not linked to the term plan. The archive looks for a shared program identifier across the meetings.

| Competing reading | Initially | After the change |
|---|---|---|
| A single sequence is established. | rejected | selected |
| The meetings may belong to unrelated programs. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Practice | daily-life retreat | daily-life retreat | pass (unchanged) |
| Evidence | meeting dates | common identifier | fail → pass |

**Why these senses matter**

- Practice · [retreat framework](../../tables/entries/spiritual-retreat.md) — The named arrangement allows participants to remain home.
- Evidence · [retreat continuity](../../tables/entries/spiritual-retreat.md) — Dates alone cannot distinguish several concurrent groups.
- Context · [schedule](../../tables/entries/temporal-organization.md) — A schedule gives dates without necessarily showing what binds the events.

**Initial reading** · The brochure names the practice. The archival link remains missing.

**Change one input** · A register ties the entire sequence to one program identifier.

**Details documented** · meeting dates → meeting dates, common identifier. All other check inputs stay fixed.

**Revised reading** · The file documents a single scheduled retreat. It has no record of individual completion.

Trace `home-sequence-initial` (incomplete) → `home-sequence-revised` (complete).

## Shared steward

**Did the museum name someone to carry out its weekly inventory duty?**

The museum charter requires a weekly inventory. Minutes name a steward but list only keys and room bookings among the steward's duties.

| Competing reading | Initially | After the change |
|---|---|---|
| The duty has a documented assignee. | rejected | selected |
| The obligation is recorded without an assignment. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Practice | weekly inventory | weekly inventory | pass (unchanged) |
| Evidence | keys, bookings | inventory assignment | fail → pass |

**Why these senses matter**

- Practice · [obligation](../../tables/entries/governance-obligation-compliance.md) — The requested evidence concerns this particular duty.
- Evidence · [responsibility](../../tables/entries/organization-role-authority.md) — An office title alone cannot allocate a specific responsibility.
- Context · [monastic office](../../tables/entries/monastic-common-life.md) — A formal role needs a link to its assigned work.

**Initial reading** · The charter establishes a duty. The minutes leave its assignment open.

**Change one input** · An attached instruction assigns weekly inventory to the named steward.

**Details documented** · keys, bookings → keys, bookings, inventory assignment. All other check inputs stay fixed.

**Revised reading** · The duty and assignment now align. A completed register would be needed to show performance.

Trace `shared-steward-initial` (incomplete) → `shared-steward-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
