# What stayed comparable across the boundary?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-changing-boundaries`

**For whom** · A reader comparing historical maps, institutions or public records across periods.

Choose an invariant object of comparison. Translate each period’s labels into explicit units or functions. List what the crosswalk retains and keep any unmatched remainder visible. Compare only the part meeting the stated coverage requirement.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Basis of the later record | matches | Basis used for comparison | — |
| Extent | Comparable elements | covers every item in | Elements of the proposed comparison | — |

**Where to stop** · A name, legal boundary, public memory and physical footprint can change separately. The crosswalk serves the named question. It does not make two historical categories interchangeable.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Annexed harbor

**Did the harbor district double in population?**

The early harbor return covers two wards and reports 800 people. The later return uses the same name for those wards plus a newly annexed island, totaling 1600. Both old wards still have separate subtotals.

| Competing reading | Initially | After the change |
|---|---|---|
| Population doubled in the old district. | unresolved | rejected |
| Annexation may explain most of the apparent increase. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | three wards | two original wards | fail → pass |
| Extent | wharf, basin | wharf, basin | pass (unchanged) |

**Why these senses matter**

- Basis · [constant geography](../../tables/entries/territorial-change.md) — A time comparison needs one geography.
- Extent · [commensurable subset](../../tables/entries/historical-comparison.md) — Both original wards can be recovered from the later return.
- Context · [relative change](../../tables/entries/comparative-quantity.md) — The denominator for growth on the old territory is its original 800 residents.

**Initial reading** · The published total doubled, but the area grew. Request the two original ward subtotals.

**Change one input** · A retabulation drops the island and returns 950 people for the old wards.

**Basis of the later record** · three wards → two original wards. All other check inputs stay fixed.

**Revised reading** · The constant-area increase is 150 people, or 18.75% of 800. The other 650 people belong to the added territory.

Trace `annexed-harbor-initial` (incomplete) → `annexed-harbor-revised` (complete).

## Vanishing inlet

**Did the inlet disappear between the two coastal surveys?**

The early chart shows an inlet below the ferry. The later chart retains a shoreline and ferry symbols but omits small inlets under its feature-selection rule. Its printed date is later than both surveys.

| Competing reading | Initially | After the change |
|---|---|---|
| The coastline changed. | unresolved | selected |
| The apparent loss may come solely from the later selection rule. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | survey date | survey date | pass (unchanged) |
| Extent | shoreline, ferry | shoreline, small inlets | fail → pass |

**Why these senses matter**

- Basis · [survey vintage](../../tables/entries/historical-map.md) — The comparison uses survey vintages despite the later printing.
- Extent · [feature selection](../../tables/entries/map-generalization.md) — Feature classes must survive both selection rules for an absence to matter.

**Initial reading** · The printed omission carries little weight. Consult the underlying field sheet at a comparable scale.

**Change one input** · The full-scale field sheet includes small inlets and depicts the ferry site as continuous filled ground.

**Comparable elements** · shoreline, ferry → shoreline, ferry, small inlets. All other check inputs stay fixed.

**Revised reading** · The field evidence supports a change at the ferry site. It leaves the date and cause of filling to other records.

Trace `vanishing-inlet-initial` (incomplete) → `vanishing-inlet-revised` (complete).

## Two assemblies

**Did the valley councils exercise the same powers as the old hill assemblies?**

Both bodies settled grazing disputes. The old assembly could also allocate pasture. The valley archive contains a dispute register but no allocations. Both served the same named grazing communities.

| Competing reading | Initially | After the change |
|---|---|---|
| The two bodies exercised the same two grazing functions. | unresolved | selected |
| Only the dispute function can be matched. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | grazing communities | grazing communities | pass (unchanged) |
| Extent | dispute settlement | dispute settlement, allocation | fail → pass |

**Why these senses matter**

- Basis · [functional correspondence](../../tables/entries/institutional-comparison.md) — The comparison concerns institutions serving the same groups.
- Extent · [retrospective crosswalk](../../tables/entries/historical-comparison.md) — Translate the functions instead of treating shared titles as equivalents.
- Context · [institutional arrangement](../../tables/entries/institution-constitutive-regulative-social-object-status-function-reified-relationship.md) — Equivalent responsibilities can be embedded in different arrangements for selecting members.

**Initial reading** · Compare dispute settlement alone. Seek evidence of who assigned pasture before extending the crosswalk.

**Change one input** · A separate allotment book names the valley council as the deciding body.

**Comparable elements** · dispute settlement → dispute settlement, allocation. All other check inputs stay fixed.

**Revised reading** · The functions now correspond in both areas. Voting rights and procedures could still differ.

Trace `two-assemblies-initial` (incomplete) → `two-assemblies-revised` (complete).

## Memorial region

**Did the heritage register preserve the whole region remembered by displaced residents?**

Residents’ maps mark a market, a spring and a burial ground. The new designation includes all three. Planning records define the region by administrative districts while the interviews use local neighborhood boundaries.

| Competing reading | Initially | After the change |
|---|---|---|
| The designation and remembered region coincide. | unresolved | selected |
| The same three landmarks could sit within two different perimeters. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | administrative districts | residents’ neighborhood | fail → pass |
| Extent | market, spring, burial ground | market, spring, burial ground | pass (unchanged) |

**Why these senses matter**

- Basis · [vernacular region](../../tables/entries/regionalization.md) — Overlapping landmarks alone cannot establish perimeter agreement.
- Extent · [value bearing attribute](../../tables/entries/heritage-significance.md) — The three valued features are common to both records.
- Context · [commemorating group](../../tables/entries/collective-memory.md) — The interview sample identifies who produced this particular remembered geography.

**Initial reading** · The landmarks match. Compare outlines on a common regional basis before claiming that the whole area is preserved.

**Change one input** · A supplementary overlay traces the designated perimeter against the residents’ named neighborhood and finds the same outline.

**Basis of the later record** · administrative districts → residents’ neighborhood. All other check inputs stay fixed.

**Revised reading** · The overlay supports perimeter agreement for the interviewed group. It leaves other groups’ memories and substantive protection open.

Trace `memorial-region-initial` (incomplete) → `memorial-region-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
