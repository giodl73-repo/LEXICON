# Who belongs in the labor indicator for this period?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `count-the-reference-week`

**For whom** · An analyst reconciling a household survey with a public chart.

Write the indicator's population, reference week and eligibility rule. Check the required activities or statuses. Then inspect exclusions that can override an apparent match. Keep the denominator beside the reported count.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Qualify | Qualifying features documented | covers every item in | Features required for inclusion | — |
| Exclude | Other statuses on record | shares nothing with | Exclusions under this measure | — |

**Where to stop** · The examples use stated survey conventions. Classification for a statistical measure does not determine legal status, the quality of a job or entitlement to support.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Town base

**Should the survey count Eli in both the base and the participating group?**

Town coverage requires an eligible resident in the reference week and excludes temporary visitors. Eli meets the study's unemployment definition and the form records residence and eligible age.

| Competing reading | Initially | After the change |
|---|---|---|
| Include Eli in both counts. | selected | rejected |
| Eli may be outside the town population. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Qualify | eligible age, resident, in labor force | eligible age, resident, in labor force | pass (unchanged) |
| Exclude | ordinary resident | temporary visitor | pass → fail |

**Why these senses matter**

- Qualify · [labor force membership](../../tables/entries/labor-force-participation.md) — Qualifying unemployment counts toward participation.
- Exclude · [participation population](../../tables/entries/labor-force-participation.md) — The residence rule governs both counts.
- Context · [target population](../../tables/entries/sampling-generalization.md) — The survey is intended to describe a particular resident population.

**Initial reading** · Include Eli in the population and labor force.

**Change one input** · A coverage audit finds a temporary visitor exception for Eli's otherwise qualifying residence record.

**Other statuses on record** · ordinary resident → temporary visitor. All other check inputs stay fixed.

**Revised reading** · Exclude Eli from both counts for this town. The recorded activity status remains separate.

Trace `town-base-initial` (complete) → `town-base-revised` (incomplete).

## Watching listings

**Does the respondent meet the ordinary search route?**

The respondent is available, has no qualifying employment or layoff exception and only read advertisements in the four-week search period. The local survey requires active contact.

| Competing reading | Initially | After the change |
|---|---|---|
| Include the respondent as unemployed. | rejected | selected |
| The ordinary search criterion is missing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Qualify | available, read listings | available, active contact | fail → pass |
| Exclude | no qualifying job | employed | pass (unchanged) |

**Why these senses matter**

- Qualify · [active search](../../tables/entries/unemployment-classification.md) — Passive reading alone does not meet the stated rule.
- Exclude · [employment screen](../../tables/entries/unemployment-classification.md) — The employment screen is clear on this file.
- Context · [statistical labor status](../../tables/entries/labor-status-quality.md) — The category is assigned under the named survey convention.

**Initial reading** · Leave the respondent outside this route.

**Change one input** · A dated log documents an application sent during the search window.

**Qualifying features documented** · available, read listings → available, active contact. All other check inputs stay fixed.

**Revised reading** · The ordinary route now qualifies. It says nothing about whether a job offer followed.

Trace `watching-listings-initial` (incomplete) → `watching-listings-revised` (complete).

## Extra shift

**Does the employee enter this broader measure through the hours component?**

The exercise includes a part-time employee wanting and available for more hours unless the short schedule was voluntary. Kai works part time and wants more hours. Availability is unknown and the schedule was imposed.

| Competing reading | Initially | After the change |
|---|---|---|
| Kai meets the hours component. | unresolved | selected |
| Availability might prevent inclusion. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Qualify | **unknown** | part time, wants more, available | unresolved → pass |
| Exclude | imposed schedule | voluntary schedule, already counted | pass (unchanged) |

**Why these senses matter**

- Qualify · [time related underemployment](../../tables/entries/labor-underutilization.md) — All three properties are needed for the exercise category.
- Exclude · [overlap control](../../tables/entries/labor-underutilization.md) — The exclusions guard the scope and prevent duplicate entries.
- Context · [labor](../../tables/entries/market-competition-production-labor-capital-finance.md) — The worker is already providing labor in this period.

**Initial reading** · Keep Kai employed and leave the additional component open.

**Change one input** · The interviewer verifies availability for another shift during the specified week.

**Qualifying features documented** · **unknown** → part time, wants more, available. All other check inputs stay fixed.

**Revised reading** · Count Kai once in the broader numerator and retain the existing place in its base.

Trace `extra-shift-initial` (incomplete) → `extra-shift-revised` (complete).

## Paid captioning

**Should the project count a captioner in its paid participation return?**

The project counts people with a paid assignment who took part this week. A signed assignment and a contribution to the captions are recorded. Duplicate claims and cancellations are excluded.

| Competing reading | Initially | After the change |
|---|---|---|
| Include the captioner in paid participation. | selected | rejected |
| The contribution may be outside an active assignment. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Qualify | assignment issued, work supplied | assignment issued, work supplied | pass (unchanged) |
| Exclude | active participation | assignment cancelled, duplicate claim | pass → fail |

**Why these senses matter**

- Qualify · [labor](../../tables/entries/market-competition-production-labor-capital-finance.md) — The entry identifies labor supplied under an assignment.
- Exclude · [participation](../../tables/entries/function-impairment-activity-limitation-disability-participation.md) — The person joined the captioning activity in the reference week.
- Context · [labor force membership](../../tables/entries/labor-force-participation.md) — Membership depends on the named activity rule for this return.

**Initial reading** · Include the contributor once under this local rule.

**Change one input** · A cancellation notice predates the week's session. The person still contributed as a volunteer.

**Other statuses on record** · active participation → assignment cancelled. All other check inputs stay fixed.

**Revised reading** · The contribution counts as participation in the activity. The cancelled assignment excludes it from the paid return.

Trace `paid-captioning-initial` (complete) → `paid-captioning-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
