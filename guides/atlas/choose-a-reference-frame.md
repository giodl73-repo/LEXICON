# Are the reported changes relative to the same thing?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `choose-a-reference-frame`

**For whom** · A reader comparing positions, velocities or heights across observing systems.

Name the origin or reference frame. Identify which component the instrument actually reports. Before subtracting two values, match both the frame and the component to the question being asked.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Frame | Reported frame or origin | matches | Required frame or origin | — |
| Component | Component supplied | matches | Component the comparison needs | — |

**Where to stop** · A coordinate transformation can make two records comparable only with sufficient information about the frames and epochs. This check cannot estimate a missing component.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Winter position

**Can the catalog editor use the listed shift as the yearly drift of this star?**

The editor needs a secular angular change in the survey frame. The record gives a combined six-month displacement containing the annual term. Several years of observations are available.

| Competing reading | Initially | After the change |
|---|---|---|
| The listed displacement already supplies the drift. | rejected | selected |
| The seasonal component is still included. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | survey frame | survey frame | pass (unchanged) |
| Component | combined displacement | secular drift | fail → pass |

**Why these senses matter**

- Frame · [astrometric epoch](../../tables/entries/stellar-parallax.md) — The epochs were reduced to the same survey frame.
- Component · [stellar proper motion](../../tables/entries/stellar-parallax.md) — A phase-dependent shift and a secular rate answer different questions.
- Context · [reference frame](../../tables/entries/geometric-reference-structure.md) — The comparison needs a common set of reference directions.

**Initial reading** · Reject the combined shift for this purpose. Fit the observations over the available epochs.

**Change one input** · The catalog now provides the fitted annual drift after estimating the parallax term separately.

**Component supplied** · combined displacement → secular drift. All other check inputs stay fixed.

**Revised reading** · Use the fitted drift for the stated frame and epoch range. Preserve its uncertainty and the fitted parallax in the source record.

Trace `winter-position-initial` (incomplete) → `winter-position-revised` (complete).

## Reference sun

**Can two radial velocity entries be compared in the required solar-system frame?**

Both tables label radial speed in the same unit. The first uses the solar-system barycenter. The second table's header omits the correction frame.

| Competing reading | Initially | After the change |
|---|---|---|
| Both already use the barycenter. | unresolved | rejected |
| The second could still be relative to the observatory. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | **unknown** | barycenter | unresolved → fail |
| Component | radial | radial | pass (unchanged) |

**Why these senses matter**

- Frame · [velocity correction frame](../../tables/entries/stellar-velocity.md) — The observer correction identifies the origin of the reported motion.
- Component · [radial motion component](../../tables/entries/stellar-velocity.md) — Both columns refer to the line-of-sight component.
- Context · [velocity](../../tables/entries/motion-measure.md) — A velocity component has a specified direction and reference.

**Initial reading** · Keep the comparison open while recovering the reduction notes.

**Change one input** · The reduction notes identify the second column as observatory-relative.

**Reported frame or origin** · **unknown** → observatory. All other check inputs stay fixed.

**Revised reading** · The two frames differ. Use the appropriate observation-time correction before comparing the values.

Trace `reference-sun-initial` (incomplete) → `reference-sun-revised` (incomplete).

## Pier zero

**Does the second pier survey supply a comparable deck elevation?**

The first crew uses local harbor zero with heights positive upward. The next crew reports the same deck point, also positive upward, against a national zero.

| Competing reading | Initially | After the change |
|---|---|---|
| The raw difference measures deck movement. | rejected | retained-option |
| The reference surfaces could explain part of the difference. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | national zero | harbor zero | fail → pass |
| Component | height upward | height upward | pass (unchanged) |

**Why these senses matter**

- Frame · [height reference surface](../../tables/entries/vertical-datum.md) — The two reported zeros belong to different systems.
- Component · [vertical transformation](../../tables/entries/vertical-datum.md) — The sign convention already agrees for the deck point.
- Context · [survey vintage](../../tables/entries/historical-map.md) — A dated survey identifies the record to which a conversion applies.

**Initial reading** · Convert the second elevation to the harbor reference before differencing.

**Change one input** · The surveyor supplies a transformed value tied to the harbor benchmark at the survey epoch.

**Reported frame or origin** · national zero → harbor zero. All other check inputs stay fixed.

**Revised reading** · The transformed elevations can be differenced. Assess benchmark stability and measurement uncertainty before claiming movement.

Trace `pier-zero-initial` (incomplete) → `pier-zero-revised` (complete).

## Subsiding quay

**Does the harbor series directly answer how high water stands relative to the quay?**

A monthly series reports the local water surface relative to a gauge fixed to the quay. A second product describes the same site's surface relative to Earth's center.

| Competing reading | Initially | After the change |
|---|---|---|
| The gauge series supplies the relative level sought. | selected | rejected |
| The plotted series may instead use the geocentric reference. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Frame | quay benchmark | quay benchmark | pass → fail |
| Component | local surface | local surface | pass (unchanged) |

**Why these senses matter**

- Frame · [relative sea level change](../../tables/entries/relative-sea-level.md) — The local separation is measured from the benchmark on the quay.
- Component · [local water surface](../../tables/entries/relative-sea-level.md) — The quantity concerns this harbor's water surface.
- Context · [geographic place](../../tables/entries/geographic-place-environment-weather-climate-earth-system-environmental-change.md) — A named harbor fixes the spatial support of the question.

**Initial reading** · The original gauge series answers the local question, including the effect of land motion.

**Change one input** · The plotting team replaces the gauge series with the Earth-centered product for the same harbor.

**Reported frame or origin** · quay benchmark → Earth center. All other check inputs stay fixed.

**Revised reading** · The new plot still describes the local surface. Recover benchmark motion or restore the gauge series for water relative to the quay.

Trace `subsiding-quay-initial` (complete) → `subsiding-quay-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
