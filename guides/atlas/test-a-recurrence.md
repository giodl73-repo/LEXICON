# Is the repeated signal coming from one source?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-a-recurrence`

**For whom** · An observer deciding which periodic signal to follow up.

Associate observations with a specific source. List the checks a proposed repetition must survive, then look for features the proposed account excludes. Inspect the actual gaps in sampling before naming a period.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Support | Checks with supporting evidence | covers every item in | Checks required for this candidate | — |
| Conflicts | Features observed in the follow-up | shares nothing with | Features incompatible with the proposed reading | — |

**Where to stop** · Passing a screen justifies follow-up under its stated assumptions. A physical identification needs independent evidence and a search for credible alternatives.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Neighboring dip

**Should the team keep the bright star as the host of the repeating dip?**

Three events have comparable depths and occur near the predicted times. The first image review shows no shift toward a neighboring star. The team requires stable depth, timing and localization for follow-up.

| Competing reading | Initially | After the change |
|---|---|---|
| The bright star remains a viable host candidate. | selected | rejected |
| A nearby variable could be responsible for the dip. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Support | depth, timing | depth, timing | pass (unchanged) |
| Conflicts | none found | dip on neighbor, detector fault | pass → fail |

**Why these senses matter**

- Support · [transit ephemeris](../../tables/entries/transit-photometry.md) — The third event supplies a check on the recurrence prediction.
- Conflicts · [astrophysical false positive](../../tables/entries/transit-photometry.md) — The proposed host fails the screen if the light loss comes from the neighbor.
- Context · [signal](../../tables/entries/information-data-signal-noise.md) — The observed dimming is real in the combined aperture even if its host is uncertain.

**Initial reading** · Retain the bright star provisionally. The repeated timing alone cannot identify the companion.

**Change one input** · Difference images at the next event place the missing light on the neighboring pair.

**Features observed in the follow-up** · none found → dip on neighbor. All other check inputs stay fixed.

**Revised reading** · Reassign the follow-up to the neighbor. The recurrence survives, but the proposed bright host fails.

Trace `neighboring-dip-initial` (complete) → `neighboring-dip-revised` (incomplete).

## Half night

**Does the run distinguish the shorter period from its daily alias?**

Two trial periods predict the nightly brightness equally well. The team will retain the shorter period alone only after a measurement at an intervening phase favors it. No result so far contradicts it.

| Competing reading | Initially | After the change |
|---|---|---|
| The existing record singles out the shorter period. | rejected | selected |
| The cadence leaves the alias unresolved. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Support | nightly fit | nightly fit, intermediate fit | fail → pass |
| Conflicts | none found | intermediate mismatch, clock error | pass (unchanged) |

**Why these senses matter**

- Support · [off cadence test](../../tables/entries/period-alias.md) — The two models give different intermediate predictions.
- Conflicts · [alias peak](../../tables/entries/period-alias.md) — The absence of a conflict is weaker than a discriminating observation.
- Context · [phase](../../tables/entries/periodic-wave-quantity.md) — Equal sampled phase can mask different rates of cycling.

**Initial reading** · Both periods fit the observed phase. Seek a reading where the predictions differ by more than the measurement uncertainty.

**Change one input** · A second observatory measures the missing phase. Its value agrees with the shorter period and lies outside the rival's predicted range.

**Checks with supporting evidence** · nightly fit → nightly fit, intermediate fit. All other check inputs stay fixed.

**Revised reading** · The shorter candidate clears this comparison with the daily alias. Other period candidates still require examination.

Trace `half-night-initial` (incomplete) → `half-night-revised` (complete).

## Alternating minima

**Can every two-day interval be treated as a return to the same eclipse?**

The archived log rounds every dip to one category. Its observed times are two days apart. The review requires repeated timing and rejects a single-type cycle if alternating depths are present.

| Competing reading | Initially | After the change |
|---|---|---|
| Each neighboring dip could be the same type of event. | retained-option | rejected |
| The two dips could belong to opposite conjunctions. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Support | regular timing | regular timing | pass (unchanged) |
| Conflicts | **unknown** | alternating depths | unresolved → fail |

**Why these senses matter**

- Support · [orbital recurrence](../../tables/entries/eclipsing-binary.md) — A consistent gap is necessary for the proposed two-day clock.
- Conflicts · [secondary minimum](../../tables/entries/eclipsing-binary.md) — The rounded log cannot distinguish the two possible minima.
- Context · [period](../../tables/entries/periodic-wave-quantity.md) — A period is defined by return to a specified state.

**Initial reading** · The timing fits. Obtain the unrounded light curve before equating successive minima.

**Change one input** · The recovered series shows a stable deep, shallow, deep sequence.

**Features observed in the follow-up** · **unknown** → alternating depths. All other check inputs stay fixed.

**Revised reading** · Neighboring minima have different depths. Test a four-day return to the same eclipse and compare velocity information if available.

Trace `alternating-minima-initial` (incomplete) → `alternating-minima-revised` (incomplete).

## Two catalogs

**Can a moving star's detections be combined into one variability record?**

A 1990 catalog and a recent survey have one candidate pair. The association rule requires epoch correction and positional agreement. Positions agree after a preliminary adjustment but the applied epoch has not been verified. Images show a single resolved source.

| Competing reading | Initially | After the change |
|---|---|---|
| The association is ready to use. | unresolved | selected |
| The position comparison may use the wrong epoch. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Support | positional agreement | epoch verified, positional agreement | fail → pass |
| Conflicts | none found | unresolved blend, second plausible source | pass (unchanged) |

**Why these senses matter**

- Support · [epoch propagation](../../tables/entries/catalog-crossmatch.md) — The candidate coordinates must refer to a common observation date.
- Conflicts · [blend ambiguity](../../tables/entries/catalog-crossmatch.md) — A single match must also survive a check for blended or competing sources.
- Context · [identifier](../../tables/entries/identity-naming-classification-versioning.md) — The two surveys use different identifiers for the proposed object.

**Initial reading** · Retain the candidate link as provisional. Inspect the epoch attached to the adjustment.

**Change one input** · The reduction file confirms propagation to the plate date using the measured proper motion.

**Checks with supporting evidence** · positional agreement → positional agreement, epoch verified. All other check inputs stay fixed.

**Revised reading** · The source passes the association screen. Reconcile the photometric bands before interpreting changes in brightness.

Trace `two-catalogs-initial` (incomplete) → `two-catalogs-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
