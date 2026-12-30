# Which part of this kitchen instruction matters?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `recover-the-kitchen-instruction`

**For whom** · A cook deciding whether an apparently similar ingredient, step or tool can do the requested job.

Identify the ingredient or surface by its properties. Name the intended effect, then check whether the proposed choice can deliver it without a disqualifying change of flavor, treatment or material.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Fit | Properties supplied by the choice | covers every item in | Properties the stated task needs | — |
| Conflict | Other effects or treatments present | shares nothing with | Effects excluded by this task | — |

**Where to stop** · A recipe can tolerate variation. Preferences are legitimate. A claim about how to care for a particular surface should follow its maker’s instructions.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Mint leaves

**Does the peppermint satisfy the salad brief as tested?**

The recipe accepts fresh culinary mint but asks for a mild finish. A comparison portion made with the available peppermint leaves has a dominant cooling taste.

| Competing reading | Initially | After the change |
|---|---|---|
| This portion meets both parts of the brief. | rejected | selected |
| The herb qualifies by category but overwhelms this salad. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Fit | fresh leaves, culinary mint | fresh leaves, culinary mint | pass (unchanged) |
| Conflict | dominant cooling | dominant cooling | fail → pass |

**Why these senses matter**

- Fit · [fresh herb form](../../tables/entries/culinary-mint.md) — Peppermint is a culinary mint in the required leaf form.
- Conflict · [cooling character](../../tables/entries/culinary-mint.md) — The tasting brief explicitly excludes a dominant cooling finish.
- Context · [substitutability](../../tables/entries/similarity-difference-analogy-equivalence-match.md) — Substitutability depends on the role in the dish as well as the plant name.

**Initial reading** · The leaves are mint. This portion misses the requested flavor balance.

**Change one input** · A second portion uses less of the same leaf and the tasters report a mild finish.

**Other effects or treatments present** · dominant cooling → gentle cooling. All other check inputs stay fixed.

**Revised reading** · The adjusted portion meets the stated sensory brief.

Trace `mint-leaves-initial` (incomplete) → `mint-leaves-revised` (complete).

## Pale base

**Does the base meet the brief for a pale, gentle sauce?**

The onions are tender and the garlic is fragrant. Both remain pale. The recipe calls for soft onion and no dark garlic.

| Competing reading | Initially | After the change |
|---|---|---|
| The base meets this brief. | selected | rejected |
| The garlic has passed the intended color. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Fit | soft onion, fragrant garlic | soft onion, fragrant garlic | pass (unchanged) |
| Conflict | pale | dark garlic | pass → fail |

**Why these senses matter**

- Fit · [softening stage](../../tables/entries/aromatic-sequence.md) — The two ingredients have different sensory endpoints.
- Conflict · [browning target](../../tables/entries/aromatic-sequence.md) — The brief excludes deep garlic browning even after the onion softens.
- Context · [workflow](../../tables/entries/coordinated-work.md) — The workflow can sequence steps so their endpoints coincide.

**Initial reading** · The observed texture and color fit the intended sauce.

**Change one input** · The next batch holds both ingredients in the pan longer and the garlic turns dark.

**Other effects or treatments present** · pale → dark garlic. All other check inputs stay fixed.

**Revised reading** · Soft onions alone cannot meet this brief. Shorten the garlic’s time in the pan.

Trace `pale-base-initial` (complete) → `pale-base-revised` (incomplete).

## Scraper edge

**Does this scraper meet the maker’s instruction for loose baked-on dough?**

The cooled surface permits a thin plastic edge and excludes metal blades and detergent. The proposed tool has a thin rigid edge with a metal insert.

| Competing reading | Initially | After the change |
|---|---|---|
| The tool meets the surface rule. | rejected | selected |
| The edge construction violates the maker’s restriction. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Fit | thin, rigid | thin, rigid | pass (unchanged) |
| Conflict | metal blade | metal blade, detergent | fail → pass |

**Why these senses matter**

- Fit · [lifting edge](../../tables/entries/cleaning-surface-compatibility.md) — A thin, firm edge can slip under the deposit like a fingernail.
- Conflict · [care permission](../../tables/entries/cleaning-surface-compatibility.md) — Material compatibility is required in addition to the useful shape.
- Context · [tool](../../tables/entries/material-object-artifact-tool-manufacturing-process.md) — A tool’s geometry and the material that contacts the object both matter.

**Initial reading** · The shape fits the lifting task but the metal contact is excluded.

**Change one input** · The cook substitutes the approved one-piece plastic scraper of the same shape.

**Other effects or treatments present** · metal blade → plastic edge. All other check inputs stay fixed.

**Revised reading** · The scraper fits the dry removal task. It offers no evidence about absorbed detergent.

Trace `scraper-edge-initial` (incomplete) → `scraper-edge-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
