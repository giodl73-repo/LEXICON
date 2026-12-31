# What can a wildlife count tell us about the population?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-a-wildlife-count`

**For whom** · A survey reader deciding whether detections support a claim about sites or animals.

Identify the unit that a detection represents and look for repeated observations of that unit. Reconstruct where, when and with what effort a detection was possible. Check which assumptions survive a second pass.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Coverage | Documented opportunities or links | covers every item in | Opportunities or links required by the claim | — |
| Conflicts | Known complications in the record | shares nothing with | Complications excluded by this interpretation | — |

**Where to stop** · Counts alone cannot reveal the probability of missing an animal. The checks test the stated survey design and leave the adequacy of a statistical model for separate review.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Reed bed

**Did the reed-bed record meet the design for a day and dusk comparison?**

Daylight visits logged zero calls. A dusk recorder logged three calls in the same week. The design requires matched durations and stable site boundaries for both periods.

| Competing reading | Initially | After the change |
|---|---|---|
| Both periods can enter the planned comparison. | selected | rejected |
| A difference in effort could invalidate the pairing. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Coverage | day, dusk | day, dusk | pass (unchanged) |
| Conflicts | none found | unequal duration, moved station | pass → fail |

**Why these senses matter**

- Coverage · [detection opportunity](../../tables/entries/site-occupancy.md) — The design explicitly covers two opportunities for detection.
- Conflicts · [detection history](../../tables/entries/site-occupancy.md) — The initial history lists paired visits of equal length at one station.
- Context · [sampling frame](../../tables/entries/sampling-generalization.md) — The station belongs to the same defined survey frame in both periods.

**Initial reading** · The pair qualifies. The dusk detections also make a claim of week-long absence untenable.

**Change one input** · The time log reveals a daylight recording that ended after one minute while the dusk recording lasted twenty.

**Known complications in the record** · none found → unequal duration. All other check inputs stay fixed.

**Revised reading** · The raw counts no longer meet the paired-effort rule. The dusk record still supplies evidence of presence.

Trace `reed-bed-initial` (complete) → `reed-bed-revised` (incomplete).

## Bridge camera

**Do three spaced passages document three identifiable otters?**

The bridge camera recorded three bursts separated by an hour. Burst A shows a distinctive tag. Bursts B and C show silhouettes. The survey requires a distinct readable tag for each claimed individual.

| Competing reading | Initially | After the change |
|---|---|---|
| The archive supports three identified otters. | rejected | selected |
| Repeat visits by a smaller number remain possible. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Coverage | tag a | tag a, tag b, tag c | fail → pass |
| Conflicts | none found | overlap, repeated tag | pass (unchanged) |

**Why these senses matter**

- Coverage · [individual identification](../../tables/entries/camera-trap-encounter.md) — Separate tag readings are required for all three passages.
- Conflicts · [encounter interval](../../tables/entries/camera-trap-encounter.md) — The bursts are separate and no tag has yet been seen twice.
- Context · [duplicate enumeration](../../tables/entries/census-coverage.md) — The risk is counting the same animal once per passage.

**Initial reading** · Three encounters are documented. Only one individual is identified.

**Change one input** · Recovered frames reveal three distinct and legible tags, one in each burst.

**Documented opportunities or links** · tag a → tag a, tag b, tag c. All other check inputs stay fixed.

**Revised reading** · The passages now document at least three tagged individuals. The total population could be larger.

Trace `bridge-camera-initial` (incomplete) → `bridge-camera-revised` (complete).

## Meadow strips

**Can both meadow counts be expressed per surveyed hectare?**

Maps show lengths for both transects and width for the east strip alone. The logs also report an uncorrected double count where the strips meet.

| Competing reading | Initially | After the change |
|---|---|---|
| Both count densities are ready to compare. | rejected | rejected |
| The west footprint and duplicated sightings need attention. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Coverage | east area | east area, west area | fail → pass |
| Conflicts | duplicate animals | duplicate animals, off-strip sightings | fail (unchanged) |

**Why these senses matter**

- Coverage · [survey footprint](../../tables/entries/animal-density.md) — Both area denominators are needed even for descriptive count densities.
- Conflicts · [population abundance](../../tables/entries/animal-density.md) — Repeated animals inflate the counted numerator under this design.
- Context · [area](../../tables/entries/geometric-measure.md) — A strip needs a width as well as a length to supply area.

**Initial reading** · Neither the missing west area nor the overlap has been resolved.

**Change one input** · A survey map supplies the west width and confirms the calculated hectares for both strips.

**Documented opportunities or links** · east area → east area, west area. All other check inputs stay fixed.

**Revised reading** · The area denominators are now available. Remove or allocate the duplicated observations before comparing counts.

Trace `meadow-strips-initial` (incomplete) → `meadow-strips-revised` (incomplete).

## Island lists

**Does the island survey qualify for the specified closed-population calculation?**

The lists contain distinct animal identities and matched recaptures. Observers record a temporary land bridge, but the movement log has yet to be reviewed.

| Competing reading | Initially | After the change |
|---|---|---|
| The calculation meets the review conditions. | unresolved | rejected |
| The survey may include arrivals between occasions. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Coverage | first list, second list, matches | first list, second list, matches | pass (unchanged) |
| Conflicts | **unknown** | new arrivals, departures | unresolved → fail |

**Why these senses matter**

- Coverage · [recapture overlap](../../tables/entries/capture-recapture.md) — The identities establish the overlap needed for the calculation.
- Conflicts · [population closure](../../tables/entries/capture-recapture.md) — The review requires evidence about movement between lists.
- Context · [conditional probability](../../tables/entries/probability-risk-uncertainty.md) — The marked fraction among encountered animals depends on the encounter process.

**Initial reading** · The overlap is usable as a description. Admission to the closed calculation awaits the movement record.

**Change one input** · The log identifies newcomers crossing the bridge before the second list.

**Known complications in the record** · **unknown** → new arrivals. All other check inputs stay fixed.

**Revised reading** · Reject the closed interpretation for this interval. Keep the matched histories for an analysis allowing movement.

Trace `island-lists-initial` (incomplete) → `island-lists-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
