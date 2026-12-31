# Who moved between these two places?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `align-two-places`

**For whom** · A researcher explaining a table of residential movement.

State whether a row counts people, trips or events. Fix the observation dates and the meaning of each location. Check which directional comparison the source actually supports.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit in the table | matches | Unit asked for | — |
| Pair | Location and time fields | covers every item in | Fields needed for comparison | — |

**Where to stop** · Two endpoints can conceal moves in between. A change of area need not identify a person's reason for moving or a change in their political status.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the depot report net deliveries between the two branches this month?](#monthly-supply)
- [Can a change of club address establish a member's change of residence?](#change-of-club)

## Mill to grove

**Does the table establish that forty people moved from Mill to Grove?**

A cell reads 40 in row Mill and column Grove. The caption counts people. The row heading identifies origins but the destination key for the column has been lost.

| Competing reading | Initially | After the change |
|---|---|---|
| The cell documents forty arrivals from Mill. | rejected | selected |
| The destination still needs verification. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | people | people | pass (unchanged) |
| Pair | row origin | row origin, column destination | fail → pass |

**Why these senses matter**

- Unit · [flow unit](../../tables/entries/migration-matrix.md) — A count of trips could include repeated travelers.
- Pair · [origin axis](../../tables/entries/migration-matrix.md) — The direction depends on both labels.
- Context · [flow](../../tables/entries/stock-flow-balance.md) — Movement during a period differs from a stock observed on one date.

**Initial reading** · The unit and origin fit. The remaining column could describe another attribute.

**Change one input** · A surviving key confirms the columns identify the later place of residence.

**Location and time fields** · row origin → row origin, column destination. All other check inputs stay fixed.

**Revised reading** · The cell supports forty people with these endpoints. It cannot count intermediate stops.

Trace `mill-to-grove-initial` (incomplete) → `mill-to-grove-revised` (complete).

## Winter rooms

**Can the label say the same person lived in West at both winter dates?**

A panel lists one resident with West at both winter checks. The table has the two dates and a stable person key.

| Competing reading | Initially | After the change |
|---|---|---|
| The two endpoints are supported for one person. | selected | rejected |
| The register follows a room. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | person | person | pass → fail |
| Pair | first winter, second winter | first winter, second winter | pass (unchanged) |

**Why these senses matter**

- Unit · [resident unit](../../tables/entries/migration-interval.md) — An occupant can change while a room remains in West.
- Pair · [residence window](../../tables/entries/migration-interval.md) — The comparison concerns two stated dates.
- Context · [circular mobility](../../tables/entries/mobility-displacement.md) — A return can give the same area at both ends of an interval.

**Initial reading** · The endpoint statement holds. Summer travel remains unknown.

**Change one input** · A technical correction identifies the key as a room code reused for successive tenants.

**Unit in the table** · person → room. All other check inputs stay fixed.

**Revised reading** · The table establishes two observations of a room. It cannot link the same person across winter checks.

Trace `winter-rooms-initial` (complete) → `winter-rooms-revised` (incomplete).

## Monthly supply

**Can the depot report net deliveries between the two branches this month?**

The dashboard counts crates carried in each direction. North sends 18 south and South sends 12 north. The two records cover the same calendar month.

| Competing reading | Initially | After the change |
|---|---|---|
| The balance is six crates toward South. | selected | rejected |
| The counts cover different periods. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | crates moved | crates moved | pass (unchanged) |
| Pair | outbound month, return month | outbound month, return month | pass → fail |

**Why these senses matter**

- Unit · [flow](../../tables/entries/stock-flow-balance.md) — The comparison needs quantities crossing the branch boundary.
- Pair · [time interval](../../tables/entries/temporal-organization.md) — The two directional totals must cover the full matching interval.
- Context · [net interchange](../../tables/entries/migration-matrix.md) — The balance is the difference between the opposing flows.

**Initial reading** · The directional counts give six net crates toward South and thirty gross transfers.

**Change one input** · A report note identifies the return total as a weekly figure. The monthly return field is absent.

**Location and time fields** · outbound month, return month → outbound month. All other check inputs stay fixed.

**Revised reading** · A weekly return cannot be subtracted from the monthly outbound total for this claim.

Trace `monthly-supply-initial` (complete) → `monthly-supply-revised` (incomplete).

## Change of club

**Can a change of club address establish a member's change of residence?**

A directory follows club headquarters from North to South using dates for the association. It lists no member's home. The claim concerns a resident moving between the same places.

| Competing reading | Initially | After the change |
|---|---|---|
| The directory establishes a residential move. | rejected | rejected |
| The association and the member are different units. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | headquarters | usual home | fail (unchanged) |
| Pair | club dates | club dates, member link | fail → pass |

**Why these senses matter**

- Unit · [residency](../../tables/entries/citizenship-nationality-residency-membership-political-status.md) — Residence concerns where the member lives under this study's definition.
- Pair · [social group](../../tables/entries/person-individual-social-actor-group-community-society.md) — The dates track a group. Its members need their own links.
- Context · [residence definition](../../tables/entries/migration-interval.md) — A location label must specify which address qualifies as residence.

**Initial reading** · The entry describes headquarters only. There is no link to one member's addresses.

**Change one input** · A roster confirms one member remained with the club over both dates. The addresses are still the headquarters.

**Location and time fields** · club dates → club dates, member link. All other check inputs stay fixed.

**Revised reading** · Membership is now linked through time. The member's home remains unknown.

Trace `change-of-club-initial` (incomplete) → `change-of-club-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
