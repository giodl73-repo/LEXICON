# Does the competition record support this comparison?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `audit-the-tournament`

**For whom** · A tournament secretary reviewing a result before posting it.

Specify the unit of contest and the convention for advancement or credit. Require the records needed to apply that convention to every contestant named in the claim.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Contest | Basis used in the ledger | matches | Basis in the announced comparison | — |
| Returns | Records available | covers every item in | Records required | — |

**Where to stop** · This audit can reproduce a result under supplied rules. It cannot infer inherent skill or an advantage caused by the format.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the club's rain estimate apply to outdoor fixtures?](#rain-odds)

## Swept board

**Does the printed table identify the match winner?**

North wins one encounter 5 to 0. South wins the next two 3 to 2. The series ranks by match wins, but the table adds games from all three cards.

| Competing reading | Initially | After the change |
|---|---|---|
| The table follows the series rule. | rejected | selected |
| The table rewards the wrong unit. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contest | game wins | match wins | fail → pass |
| Returns | first, second, third | first, second, third | pass (unchanged) |

**Why these senses matter**

- Contest · [scoring unit](../../tables/entries/game-scoring.md) — The league gives one credit per won encounter.
- Returns · [score ledger](../../tables/entries/game-scoring.md) — All three results are needed to reconstruct the standings.
- Context · [constitutive game rule](../../tables/entries/game-convention.md) — The competition supplies the rule that gives a result its consequence.

**Initial reading** · North leads nine games to six. South won two matches and earns the series.

**Change one input** · The secretary groups the same cards by match and counts one win for each majority.

**Basis used in the ledger** · game wins → match wins. All other check inputs stay fixed.

**Revised reading** · The corrected table now gives South the series by two matches to one.

Trace `swept-board-initial` (incomplete) → `swept-board-revised` (complete).

## Switch sides

**Did the league observe both starting roles for the same pair?**

The results book names two players and records a first game and a return with roles reversed. The audit requires the same opponents throughout.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair exchanged roles. | selected | rejected |
| The return involved a different opponent. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contest | same pair | same pair | pass → fail |
| Returns | first game, return game | first game, return game | pass (unchanged) |

**Why these senses matter**

- Contest · [opponent pair](../../tables/entries/opening-advantage.md) — A new opponent changes the comparison.
- Returns · [return game](../../tables/entries/opening-advantage.md) — The league needs one record in each order.
- Context · [experimental manipulation](../../tables/entries/experimental-comparison.md) — A comparison specifies what stays fixed while the focal condition changes.

**Initial reading** · The records meet the crossover requirement. Two results cannot settle a general advantage.

**Change one input** · The return card identifies a substitute playing under the same team name.

**Basis used in the ledger** · same pair → substitute opponent. All other check inputs stay fixed.

**Revised reading** · The team swapped positions. The two individuals did not exchange roles against one another.

Trace `switch-sides-initial` (complete) → `switch-sides-revised` (incomplete).

## Opposite halves

**Does the draw rule out a semifinal between the two captains?**

The event uses a fixed bracket. The top captain's route is printed. A second page with the other captain's slot and route is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The draw proves they cannot meet until the final. | rejected | selected |
| The available path is insufficient. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contest | fixed bracket | fixed bracket | pass (unchanged) |
| Returns | top path | top path, other path | fail → pass |

**Why these senses matter**

- Contest · [advance rule](../../tables/entries/elimination-bracket.md) — Redrawing after each round would invalidate fixed routes.
- Returns · [meeting node](../../tables/entries/elimination-bracket.md) — Their earliest common contest depends on both starting slots.
- Context · [opponent uncertainty](../../tables/entries/skill-chance-strategy.md) — The rules can constrain opponents even while results remain uncertain.

**Initial reading** · One path cannot rule out a shared semifinal.

**Change one input** · The second page places the other captain in the opposite half with no earlier shared slot.

**Records available** · top path → top path, other path. All other check inputs stay fixed.

**Revised reading** · They can first meet in the final, conditional on both advancing.

Trace `opposite-halves-initial` (incomplete) → `opposite-halves-revised` (complete).

## Rain odds

**Does the club's rain estimate apply to outdoor fixtures?**

The secretary counts rainy days among all fixture dates. The question asks about outdoor dates only. The calendar identifies venue and weather for every match.

| Competing reading | Initially | After the change |
|---|---|---|
| The estimate already uses the outdoor condition. | rejected | selected |
| Indoor dates are still in the base. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contest | all fixtures | outdoor fixtures | fail → pass |
| Returns | venue, weather | venue, weather | pass (unchanged) |

**Why these senses matter**

- Contest · [conditional probability](../../tables/entries/probability-risk-uncertainty.md) — Changing the conditioning event can change the rate.
- Returns · [assumption](../../tables/entries/scenario-assumption-condition-case.md) — The club assumes the venue label and weather belong to the same fixture.
- Context · [opponent pair](../../tables/entries/opening-advantage.md) — Matching a comparison set matters even if the final percentages coincide.

**Initial reading** · The records allow the calculation. The published base is too broad.

**Change one input** · The secretary restricts both the rainy count and the total to dates with outdoor fixtures.

**Basis used in the ledger** · all fixtures → outdoor fixtures. All other check inputs stay fixed.

**Revised reading** · The result now describes that subset. It need not predict next season.

Trace `rain-odds-initial` (incomplete) → `rain-odds-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
