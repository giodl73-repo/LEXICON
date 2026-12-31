# Can two services draw on the same reserve?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `stress-a-shared-power-budget`

**For whom** · A planner comparing service promises with an existing power and duration ledger.

Align the service intervals and total the simultaneous loads. Count a shared reserve once, remove prior commitments and check both available power and sustainable duration at the specified load. Revisit the schedule or service priorities if either test fails.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Power | Available simultaneous output | is at least | Required simultaneous output | kilowatts |
| Duration | Time budget for the service interval | is at least | Length of the service interval | minutes |

**Where to stop** · The figures are illustrative accounting constraints. The checks do not establish physical operability, safety or authorization to change a live system.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Library and studio

**Can the library and studio share a 50 kilowatt reserve for half an hour?**

The library needs 30 kilowatts and the studio needs 25 over the same half hour. The reserve is rated at 50 kilowatts. Its energy budget would sustain the combined demand for 40 minutes if adequate power were available.

| Competing reading | Initially | After the change |
|---|---|---|
| Both commitments fit the shared reserve. | rejected | selected |
| The overlap creates a five kilowatt power shortfall. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Power | 50 | 55 | fail → pass |
| Duration | 40 | 30 | pass (unchanged) |

**Why these senses matter**

- Power · [shared reserve claim](../../tables/entries/shared-power-reserve.md) — The two commitments coincide and draw from one source.
- Duration · [reserve endurance](../../tables/entries/shared-power-reserve.md) — The separate energy budget covers the requested duration at the modeled load.
- Context · [service level](../../tables/entries/infrastructure-service.md) — Both services promise the same half-hour level of delivery.

**Initial reading** · The duration budget fits. Simultaneous power falls five kilowatts short, so the service promises need reconciliation.

**Change one input** · A corrected resource ledger confirms five additional independent kilowatts for the full interval, with the same combined energy budget.

**Available simultaneous output** · 50 → 55. All other check inputs stay fixed.

**Revised reading** · The stated power and duration constraints now fit exactly or better. No spare simultaneous power remains.

Trace `library-and-studio-initial` (incomplete) → `library-and-studio-revised` (complete).

## Offset clocks

**Does the combined quarter-hour peak fit a 40 kilowatt allowance?**

Two rooms share an allowance of 40 kilowatts. The first combined report shows a 45 kilowatt peak for one quarter hour. The resource has a confirmed readiness window of one hour, with no energy constraint over the measured quarter hour.

| Competing reading | Initially | After the change |
|---|---|---|
| The rooms fit within the shared interval allowance. | rejected | selected |
| The reported overlap exceeds the power limit. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Power | 40 | 45 | fail → pass |
| Duration | 60 | 15 | pass (unchanged) |

**Why these senses matter**

- Power · [coincident peak demand](../../tables/entries/coincident-peak.md) — The peak of aligned sums is the relevant power requirement.
- Duration · [common demand interval](../../tables/entries/coincident-peak.md) — The resource is available throughout the compared quarter hour.
- Context · [electrical power](../../tables/entries/electrical-quantity.md) — The interval values describe electrical power in kilowatts.

**Initial reading** · The reported peak exceeds the allowance by five kilowatts.

**Change one input** · A clock correction aligns the interval logs and puts the separate peaks in different quarters. The largest combined quarter is 38 kilowatts.

**Required simultaneous output** · 45 → 38. All other check inputs stay fixed.

**Revised reading** · The corrected peak fits the power allowance over the stated interval. Keep the clock correction with the calculation.

Trace `offset-clocks-initial` (incomplete) → `offset-clocks-revised` (complete).

## Evening display

**Can the stored supply support a 12 kilowatt display for 90 minutes?**

A display needs 12 kilowatts for 90 minutes. The store permits 15 kilowatts and the initial ledger shows 24 kilowatt-hours usable at the output, equivalent to 120 minutes at this load.

| Competing reading | Initially | After the change |
|---|---|---|
| Both requirements fit the stored supply. | selected | rejected |
| The initial charge might be too low for the full interval. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Power | 15 | 12 | pass (unchanged) |
| Duration | 120 | 90 | pass → fail |

**Why these senses matter**

- Power · [storage discharge rating](../../tables/entries/storage-discharge-duration.md) — The outlet rating exceeds the required constant rate.
- Duration · [discharge duration](../../tables/entries/storage-discharge-duration.md) — The usable output energy sets the supported time.
- Context · [delivered energy](../../tables/entries/energy-service.md) — The energy budget is measured at the point of delivery.

**Initial reading** · The initial ledger gives thirty minutes of duration margin at the requested power.

**Change one input** · A corrected initial charge record shows only 12 usable kilowatt-hours, enough for sixty minutes at the same load.

**Time budget for the service interval** · 120 → 60. All other check inputs stay fixed.

**Revised reading** · The power rating still fits. The available energy now leaves thirty minutes uncovered.

Trace `evening-display-initial` (complete) → `evening-display-revised` (incomplete).

## Summer hall

**Does the summer record support the hall's hour-long service commitment?**

The hall needs 80 kilowatts for an hour. The summer assessment lists 75 net, with only 45 minutes of confirmed readiness during the service interval. The time check is independent of the output ceiling.

| Competing reading | Initially | After the change |
|---|---|---|
| The record establishes both required conditions. | rejected | rejected |
| Power capability and readiness time are each short. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Power | 75 | 80 | fail → pass |
| Duration | 45 | 60 | fail (unchanged) |

**Why these senses matter**

- Power · [seasonal capability](../../tables/entries/seasonal-generating-capacity.md) — The summer service uses seasonal net capability.
- Duration · [availability window](../../tables/entries/seasonal-generating-capacity.md) — A separate readiness record must cover the full hour.
- Context · [resource commitment](../../tables/entries/operational-resource-capacity-demand.md) — The service commitment binds an amount to a period.

**Initial reading** · Both limits are missed on the submitted evidence.

**Change one input** · A corrected seasonal test sheet confirms 85 kilowatts net. The readiness schedule is unchanged.

**Available simultaneous output** · 75 → 85. All other check inputs stay fixed.

**Revised reading** · The power ceiling is adequate. Fifteen minutes of the service interval still lack confirmed availability.

Trace `summer-hall-initial` (incomplete) → `summer-hall-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
