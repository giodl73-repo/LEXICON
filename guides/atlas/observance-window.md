# Was the act inside the observance?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `observance-window`

**For whom** · A reader relating a civil timestamp to a community’s ritual day.

Get the local rule and any personal variation before comparing times. Convert both events to minutes from one named midnight. Start is inclusive and end is exclusive in these examples. Carry minutes past 1440 for a span that crosses midnight.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Onset | Action time | is at least | First included minute | minutes from origin |
| Close | Action time | falls strictly before | First excluded minute | minutes from origin |

**Where to stop** · Intervals here are invented local conventions. The arithmetic can place an event. It cannot decide observance, devotion, health or eligibility for an exemption.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Day at dusk

**Did a Friday evening lamp lighting belong to the festival day?**

The association’s day starts at 18:00 Friday and ends at 18:00 Saturday. The diary records Friday 19:00. Count from Friday midnight.

| Competing reading | Initially | After the change |
|---|---|---|
| The lamp was lit before the local festival day began. | rejected | selected |
| The ritual day was already under way. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Onset | 1140 | 1080 | pass → fail |
| Close | 1140 | 2520 | pass (unchanged) |

**Why these senses matter**

- Onset · [religious day boundary](../../tables/entries/religious-calendar.md) — The lamp was lit an hour after the opening boundary.
- Close · [calendar correspondence](../../tables/entries/religious-calendar.md) — Count the next evening in the same minute scale.

**Initial reading** · The original local boundary includes the lighting despite the civil date. Confirm whether the district announced a variation.

**Change one input** · A local postponement moves the start to 20:00 on Friday.

**First included minute** · 1080 → 1200. All other check inputs stay fixed.

**Revised reading** · The same action now falls before opening. A change of rule can move the classification without moving the lamp.

Trace `day-at-dusk-initial` (complete) → `day-at-dusk-revised` (incomplete).

## Meal exemption

**Does the meal at 16:00 fall within the person’s period of abstention?**

A handbook specifies 06:00 to 18:00. The register notes an individual dispensation but its end time is illegible. The start is unchanged. Count from that morning’s midnight.

| Competing reading | Initially | After the change |
|---|---|---|
| The general interval governs the meal. | unresolved | rejected |
| The individual interval may have ended early. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Onset | 960 | 360 | pass (unchanged) |
| Close | 960 | **unknown** | unresolved → fail |

**Why these senses matter**

- Onset · [fasting interval](../../tables/entries/fasting-abstention.md) — The participant’s interval began at 06:00.
- Close · [dispensation](../../tables/entries/vocation-rule-of-life.md) — The individual instruction controls the end.
- Context · [observance exemption](../../tables/entries/fasting-abstention.md) — A local exemption changes the obligation for this participant.
- Context · [deontic exemption](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — The recorded variation modifies one person’s obligation within this local rule.

**Initial reading** · The personal closing time is unknown. Applying the handbook end silently would erase the dispensation.

**Change one input** · A legible duplicate gives 15:00 as the first unrestricted minute.

**First excluded minute** · **unknown** → 900. All other check inputs stay fixed.

**Revised reading** · At 960 minutes the meal is outside the personal interval. This result describes timing alone.

Trace `meal-exemption-initial` (incomplete) → `meal-exemption-revised` (incomplete).

## Last station

**Was the pilgrim’s final stamp obtained during the appointed visit?**

The itinerary assigns the station from 09:00 until 12:00, with noon reserved for a change of custodians. The final stamp is timed 12:00 exactly. Count from local midnight.

| Competing reading | Initially | After the change |
|---|---|---|
| A noon stamp is close enough to finish the assigned visit. | rejected | selected |
| The station had already passed to the next group. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Onset | 720 | 540 | pass (unchanged) |
| Close | 720 | 720 | fail → pass |

**Why these senses matter**

- Onset · [ritual itinerary](../../tables/entries/pilgrimage-itinerary.md) — Use the slot for the final station.
- Close · [local observance decision](../../tables/entries/religious-calendar.md) — The local closing rule excludes the turnover minute.
- Context · [time interval](../../tables/entries/temporal-organization.md) — The shared noon boundary belongs to only one of the two successive slots.

**Initial reading** · Noon is the first excluded minute. Look for an authorized change to the station schedule.

**Change one input** · The custodian’s notice extends the first group’s period to 12:15.

**First excluded minute** · 720 → 735. All other check inputs stay fixed.

**Revised reading** · The extension brings the stamp inside the slot. A stamp still cannot establish the pilgrim’s intention.

Trace `last-station-initial` (incomplete) → `last-station-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
