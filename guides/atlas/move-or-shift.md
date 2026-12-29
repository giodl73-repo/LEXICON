# What changed in this market comparison?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `move-or-shift`

**For whom** · A reader checking an explanation of a price or quantity change.

Specify the relationship to be compared and the conditions held fixed. Identify the evidence for a change in that relationship or a movement along it. Check the model before extending an observed comparison to a prediction.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Object | Relation examined | matches | Relation named in the explanation | — |
| Test | Evidence documented | includes | Evidence needed to support this account | — |

**Where to stop** · Prices and quantities can change together for several reasons. The cases assume simple stated schedules and do not identify a real market mechanism from two observations.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Exhibition tickets

**Do the two buyer schedules show increased demand at five tokens?**

The survey asks visitors how many tickets they would buy at five tokens before and after a new exhibition. The tallies rise from twenty to thirty at the stated price.

| Competing reading | Initially | After the change |
|---|---|---|
| The schedules show greater demand at five. | selected | rejected |
| The later figure may reflect a lower price. | rejected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | buyer schedule | buyer schedule | pass (unchanged) |
| Test | more at five | more at five | pass → fail |

**Why these senses matter**

- Object · [demand schedule](../../tables/entries/demand-shift.md) — The survey concerns quantities buyers would choose.
- Test · [constant price demand comparison](../../tables/entries/demand-shift.md) — The two responses are compared at a common price.
- Context · [price](../../tables/entries/cost-price-value-return.md) — The price fixes the row used for comparison.

**Initial reading** · The survey supports greater stated demand at this price.

**Change one input** · The later questionnaire actually quoted four tokens for thirty tickets and gave no response at five.

**Evidence documented** · more at five → more at four. All other check inputs stay fixed.

**Revised reading** · The observed increase is compatible with a price response. Obtain a later five-token observation before inferring a shift.

Trace `exhibition-tickets-initial` (complete) → `exhibition-tickets-revised` (incomplete).

## Paper cost

**Does the seller file show a smaller offer at two tokens?**

A higher paper cost is recorded. The first statement offers seventy posters at two tokens. The later statement lists fifty as a maximum capacity and gives no offer.

| Competing reading | Initially | After the change |
|---|---|---|
| The seller reduced the offer at two. | rejected | rejected |
| The second statement may concern capacity alone. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | capacity record | seller offer | fail → pass |
| Test | first offer at two | smaller later offer at two | fail (unchanged) |

**Why these senses matter**

- Object · [supply schedule](../../tables/entries/supply-shift.md) — The later figure lacks the required kind of relationship.
- Test · [constant price supply comparison](../../tables/entries/supply-shift.md) — The price comparison needs the second offer.
- Context · [capacity](../../tables/entries/operational-resource-capacity-demand.md) — The capacity amount sets a limit rather than a quoted sale.

**Initial reading** · Do not label the capacity record a supply schedule.

**Change one input** · A signed correction identifies fifty as an offer, though it gives a price of three tokens.

**Relation examined** · capacity record → seller offer. All other check inputs stay fixed.

**Revised reading** · Both records now give offers. The fixed-price comparison is still missing.

Trace `paper-cost-initial` (incomplete) → `paper-cost-revised` (incomplete).

## Sold out show

**Does the register prove the three-token price clears the market?**

The register records thirty tickets bought and thirty sold. The exercise requires equal independent plans at three tokens. A separate intentions survey exists but is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The price clears the model market. | unresolved | rejected |
| Completed exchanges might hide a queue. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | three token price | three token price | pass (unchanged) |
| Test | **unknown** | equal plans | unresolved → fail |

**Why these senses matter**

- Object · [clearing price](../../tables/entries/market-equilibrium.md) — All the counts refer to the proposed price.
- Test · [equilibrium quantity](../../tables/entries/market-equilibrium.md) — The transaction count cannot supply unobserved demand.
- Context · [market](../../tables/entries/market-competition-production-labor-capital-finance.md) — The exercise defines the market as this show and its ticket holders and prospective buyers.

**Initial reading** · The equality of trades is known. The equality of plans is open.

**Change one input** · The survey confirms forty desired purchases against thirty offered.

**Evidence documented** · **unknown** → demand forty supply thirty. All other check inputs stay fixed.

**Revised reading** · There is excess demand of ten at three tokens. The register still balances as a transaction record.

Trace `sold-out-show-initial` (incomplete) → `sold-out-show-revised` (incomplete).

## Midpoint fares

**Does the fare worksheet calculate the signed midpoint elasticity of demand?**

On the supplied schedule fares rise from nine to eleven while trips fall from 110 to 90. The worksheet divides both differences by their starting values.

| Competing reading | Initially | After the change |
|---|---|---|
| The worksheet implements the requested convention. | rejected | selected |
| The initial bases make the calculation directional. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | demand | demand | pass (unchanged) |
| Test | initial bases | midpoint bases | fail → pass |

**Why these senses matter**

- Object · [elasticity object](../../tables/entries/price-elasticity.md) — The supplied schedule holds other influences fixed for riders.
- Test · [arc convention](../../tables/entries/price-elasticity.md) — The comparison calls for a base of ten for fares and 100 for trips.
- Context · [price](../../tables/entries/cost-price-value-return.md) — The fare is the price of one trip.

**Initial reading** · The worksheet uses the correct relationship but different percentage bases.

**Change one input** · The calculation is revised to use the mean of each pair as its base.

**Evidence documented** · initial bases → midpoint bases. All other check inputs stay fixed.

**Revised reading** · The signed ratio is minus one under the midpoint convention. That value applies to this interval.

Trace `midpoint-fares-initial` (incomplete) → `midpoint-fares-revised` (complete).

## Linear tickets

**Does the model project twenty purchases when the fare is five?**

The stipulated demand rule gives quantity as thirty minus twice the fare if the hall size stays fixed. The scenario sets the fare to five and holds hall size fixed.

| Competing reading | Initially | After the change |
|---|---|---|
| The projection of twenty follows from this scenario. | selected | rejected |
| The calculation may use conditions outside the rule. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | thirty minus twice fare | thirty minus twice fare | pass (unchanged) |
| Test | hall fixed | hall fixed | pass → fail |

**Why these senses matter**

- Object · [mathematical function](../../tables/entries/mathematical-relation-solving.md) — The function maps a fare of five to twenty.
- Test · [conditional projection](../../tables/entries/prediction-forecast-conditional-projection-backtest-skill.md) — The projection is conditional on unchanged hall size.
- Context · [demand schedule](../../tables/entries/demand-shift.md) — The schedule applies only to the market conditions it specifies.

**Initial reading** · The calculation is supported as a conditional projection.

**Change one input** · The scenario now includes an expanded hall and supplies no revised demand relation.

**Evidence documented** · hall fixed → hall expanded. All other check inputs stay fixed.

**Revised reading** · The arithmetic for the old schedule remains correct. The new scenario lacks an applicable rule.

Trace `linear-tickets-initial` (complete) → `linear-tickets-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
