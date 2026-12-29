# Which dates still fit the evidence?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `bound-an-episode`

**For whom** · A historian testing a proposed date against two independent limits.

Define the event being dated. Put the candidate and both limits on a single year scale. Find the earliest and latest possible years from evidence about that event. Test both ends inclusively and mark any missing bound.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Lower | Proposed year | is at least | Earliest permissible year | calendar year |
| Upper | Proposed year | is at most | Latest permissible year | calendar year |

**Where to stop** · A surviving interval can hold many dates. A candidate inside it is possible, and a boundary for one institution may occur well before the same change reaches another.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Warehouse fire

**Could the warehouse fire belong to the winter of 1872?**

A company letter mentions the warehouse fire in 1875. The warehouse first appears in a tax register in 1873. A researcher treats that appearance as the earliest possible construction year.

| Competing reading | Initially | After the change |
|---|---|---|
| Under the proposed bounds, 1872 is excluded. | selected | rejected |
| Registration may have lagged behind construction. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Lower | 1872 | 1873 | fail → pass |
| Upper | 1872 | 1875 | pass (unchanged) |

**Why these senses matter**

- Lower · [earliest possible date](../../tables/entries/contested-dating.md) — This bound depends on a construction assumption.
- Upper · [latest possible date](../../tables/entries/contested-dating.md) — The letter establishes that the event had occurred by 1875.
- Context · [assumption](../../tables/entries/scenario-assumption-condition-case.md) — First assessment is documented. The date construction began is an assumption to test.

**Initial reading** · The candidate fails under the register assumption. Test whether first assessment really dates construction.

**Change one input** · An opening notice establishes that the warehouse was standing in 1870.

**Earliest permissible year** · 1873 → 1870. All other check inputs stay fixed.

**Revised reading** · The new lower bound admits 1872 alongside other years. Seek a contemporary loss account to narrow the interval.

Trace `warehouse-fire-initial` (incomplete) → `warehouse-fire-revised` (complete).

## End of strike

**Does the march of 1913 belong to the first strike episode?**

The stoppage began in 1912. A chronology initially treats the 1914 contract as its end. The relevant episode is defined by continuous suspension of work.

| Competing reading | Initially | After the change |
|---|---|---|
| The march was part of a continuing strike. | retained-option | rejected |
| The march occurred after continuous work had resumed. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Lower | 1913 | 1912 | pass (unchanged) |
| Upper | 1913 | 1914 | pass → fail |

**Why these senses matter**

- Lower · [episode onset](../../tables/entries/historical-episode.md) — The march follows the known onset.
- Upper · [episode closure](../../tables/entries/historical-episode.md) — Closure depends on the chosen definition of the episode.
- Context · [process](../../tables/entries/state-event-transition-process-lifecycle.md) — The wider organizing process can continue after a particular stoppage ends.

**Initial reading** · The march fits the provisional dates. Check the return to work because the definition turns on stoppage. Settlement is a separate event.

**Change one input** · Payroll and return notices show continuous work resumed in December 1912.

**Latest permissible year** · 1914 → 1912. All other check inputs stay fixed.

**Revised reading** · The march falls after the first episode by the stated rule. It can still belong to a broader campaign.

Trace `end-of-strike-initial` (complete) → `end-of-strike-revised` (incomplete).

## Paper to register

**Could the provincial transition to bound registers have occurred in 1840?**

The binding office opened in 1838. A national decree proclaimed the new period in 1840. The province’s first complete bound register has lost its title leaf. The question concerns local adoption.

| Competing reading | Initially | After the change |
|---|---|---|
| The proclamation dates the provincial change. | unresolved | rejected |
| Local recording practices followed their own timetable. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Lower | 1840 | 1838 | pass (unchanged) |
| Upper | 1840 | **unknown** | unresolved → fail |

**Why these senses matter**

- Lower · [uneven transition](../../tables/entries/historical-periodization.md) — The provincial office constrains the first possible use of this system.
- Upper · [rupture criterion](../../tables/entries/continuity-rupture.md) — A provincial record is needed to bound adoption from above.

**Initial reading** · National and provincial dates could coincide. With no latest local bound, a decree cannot establish the transition.

**Change one input** · An attached return reports the full provincial system operating throughout 1839.

**Latest permissible year** · **unknown** → 1839. All other check inputs stay fixed.

**Revised reading** · Local adoption predates 1840. Retain the decree as a boundary for the national rule and record the earlier provincial practice.

Trace `paper-to-register-initial` (incomplete) → `paper-to-register-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
