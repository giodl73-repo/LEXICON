# How far does the pattern really extend?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `map-the-reach`

**For whom** · A geographer testing a proposed service area or zone of diffusion.

Define the process that could connect the places. Choose a travel-time limit from the stated question, measure the actual route and look for the local trace that would distinguish reach from use. Test each proposed outlying place separately.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Impedance | Travel time by the stated route | is at most | Travel budget for this claim | minutes |
| Trace | Traces at the proposed destination | includes | Evidence needed for this link | — |

**Where to stop** · The travel budget belongs to the example. A plausible route is a necessary condition only for the specified mechanism. Membership in a modeled area does not prove that everyone travels, adopts or participates.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Market town

**Is the hill village part of the town’s half-hour market catchment?**

The village lies nearby on a straight-line map. Receipts during the survey period show shoppers from the village. A road survey gives 42 minutes from the village to the market by the winter route.

| Competing reading | Initially | After the change |
|---|---|---|
| The nearby village belongs to the half-hour area. | rejected | selected |
| This village supplies customers from outside that modeled area. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Impedance | 42 | 30 | fail → pass |
| Trace | village receipts | village receipts | pass (unchanged) |

**Why these senses matter**

- Impedance · [travel impedance](../../tables/entries/spatial-catchment.md) — Use the road journey rather than distance on the page.
- Trace · [service centrality](../../tables/entries/settlement-centrality.md) — The receipts show a service relationship beyond the town itself.
- Context · [observed catchment](../../tables/entries/spatial-catchment.md) — A customer origin can be observed even beyond a planning threshold.
- Context · [route](../../tables/entries/spatial-operating-context.md) — An actual route can put a nearby village beyond the travel-time cutoff.

**Initial reading** · The village is in the observed catchment but outside the stated half-hour zone. Check seasonal route availability.

**Change one input** · A reopened bridge reduces the measured winter trip to 26 minutes.

**Travel time by the stated route** · 42 → 26. All other check inputs stay fixed.

**Revised reading** · It now belongs to both. The new route changes accessibility without establishing that more people shop there.

Trace `market-town-initial` (incomplete) → `market-town-revised` (complete).

## Seed exchange

**Did the new seed practice spread to the plateau through the weekly exchange?**

The exchange runs a 60-minute demonstration circuit. The plateau lies 48 minutes along the route. Growers there adopt the practice in the same month as the lowlands, when both areas also receive a district bulletin.

| Competing reading | Initially | After the change |
|---|---|---|
| Exchange visitors introduced the practice. | retained-option | selected |
| A common bulletin prompted separate adoption. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Impedance | 48 | 60 | pass (unchanged) |
| Trace | district bulletin | demonstration followed by local trial | fail → pass |

**Why these senses matter**

- Impedance · [service area](../../tables/entries/spatial-catchment.md) — The plateau fits the proposed circuit.
- Trace · [contagious diffusion](../../tables/entries/spatial-diffusion.md) — Timing and contact must connect this route to local adoption.
- Context · [common stimulus](../../tables/entries/spatial-diffusion.md) — Both places received information without needing contact with each other.
- Context · [abduction](../../tables/entries/inference-deduction-induction-abduction-analogy.md) — The two accounts make different predictions about visits. Evidence of one visit can favor an explanation locally.

**Initial reading** · The route is feasible but simultaneous adoption is ambiguous. Look for a sequence linking visitors to local trials.

**Change one input** · A grower’s log records a demonstration visit followed by a first trial using the visitor’s notes.

**Traces at the proposed destination** · district bulletin → district bulletin, demonstration followed by local trial. All other check inputs stay fixed.

**Revised reading** · The log supports the route for this grower. It leaves independent responses to the bulletin elsewhere possible.

Trace `seed-exchange-initial` (incomplete) → `seed-exchange-revised` (complete).

## Meadow edge

**Did cultivation expand into the outer meadow along the cart track?**

A field crew using the specified track can reach the plot in 35 minutes of the 40-minute budget. Aerial images show a change from scrub to bare ground. There is no land-use survey for the later image.

| Competing reading | Initially | After the change |
|---|---|---|
| The track supported expansion of cultivation. | unresolved | rejected |
| Clearing for storage produced a similar image without cropping. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Impedance | 35 | 40 | pass (unchanged) |
| Trace | **unknown** | cultivation at the plot | unresolved → fail |

**Why these senses matter**

- Impedance · [travel impedance](../../tables/entries/spatial-catchment.md) — The plot is accessible by the proposed route.
- Trace · [historical land use inference](../../tables/entries/landscape-change.md) — Bare cover does not identify the activity on the land.
- Context · [land cover transition](../../tables/entries/landscape-change.md) — The change of visible cover survives the revised account of use.

**Initial reading** · Map the cover change. Seek evidence of the activity before drawing a cultivation boundary.

**Change one input** · A dated field inventory records a storage yard and no crops at that plot during the later survey.

**Traces at the proposed destination** · **unknown** → storage yard. All other check inputs stay fixed.

**Revised reading** · The plot remains accessible but the site record favors storage. Remove it from the documented cultivated area for this survey.

Trace `meadow-edge-initial` (incomplete) → `meadow-edge-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
