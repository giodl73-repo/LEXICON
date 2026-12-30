# Should the two contributions reinforce, cancel or stay separate?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `ask-what-adds`

**For whom** · A reader checking a claim about overlapping signals or alternatives.

Name the quantity that combines before the final measurement. Check the relation between the contributions at the actual observation point and over the measured interval. Compare the predicted pattern with the observed one.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Combine | Quantity combined in the account | matches | Quantity the model combines | — |
| Pattern | Pattern on the diagnostic observation | matches | Pattern required under the stated conditions | — |

**Where to stop** · A low reading at one location need not mean that all the energy disappeared. Phase, coherence and the information carried by the experiment matter.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Do the two velocity sensors describe canceling motions of the platform parts?](#paired-motion)

## String mark

**Is this mark a displacement node in the standing pattern?**

A camera measures signed transverse displacement of a mark. Two contributions cancel in the first frame. The remaining frames of the cycle show the mark moving up and down.

| Competing reading | Initially | After the change |
|---|---|---|
| The mark stays at a displacement node. | rejected | selected |
| The first frame captures a zero crossing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Combine | signed displacement | signed displacement | pass (unchanged) |
| Pattern | moves during cycle | zero throughout | fail → pass |

**Why these senses matter**

- Combine · [signed superposition](../../tables/entries/wave-superposition.md) — Both waves act along the measured transverse direction.
- Pattern · [standing node](../../tables/entries/wave-superposition.md) — A node must stay at zero throughout the cycle.
- Context · [phase](../../tables/entries/periodic-wave-quantity.md) — Different phases of a cycle can give the same instantaneous displacement.

**Initial reading** · The mark moves and therefore cannot be a fixed node.

**Change one input** · The camera operator corrects a tracking error. The marked point stays at zero through repeated cycles while adjacent points move.

**Pattern on the diagnostic observation** · moves during cycle → zero throughout. All other check inputs stay fixed.

**Revised reading** · The persistent zero with neighboring motion supports a node.

Trace `string-mark-initial` (incomplete) → `string-mark-revised` (complete).

## Tuning pulses

**Does the observed fluctuation fit beating between these two tones?**

Two steady tones of comparable level arrive at 440 and 443 hertz. A microphone at the listener records roughly three envelope maxima per second.

| Competing reading | Initially | After the change |
|---|---|---|
| The observed rate fits the two-tone account. | selected | rejected |
| That account predicts a different rate. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Combine | sound pressures | sound pressures | pass (unchanged) |
| Pattern | three per second | three per second | pass → fail |

**Why these senses matter**

- Combine · [pressure sum](../../tables/entries/acoustic-beats.md) — The pressure waves combine before the amplitude envelope is measured.
- Pattern · [beat rate](../../tables/entries/acoustic-beats.md) — The absolute difference of 443 and 440 is three hertz.
- Context · [listening position](../../tables/entries/sound-audition.md) — The comparison uses the signal available at the listener’s position.

**Initial reading** · The observed modulation fits the predicted difference.

**Change one input** · A longer calibrated recording resolves five maxima per second with the same two measured tone frequencies.

**Pattern on the diagnostic observation** · three per second → five per second. All other check inputs stay fixed.

**Revised reading** · The two stated frequencies alone do not explain this rate. Check for other modulation.

Trace `tuning-pulses-initial` (complete) → `tuning-pulses-revised` (incomplete).

## Dark detector

**Does this worksheet calculate the dark result by coherent addition?**

The two indistinguishable contributions have equal magnitude and opposite phase. No path record survives. The worksheet reports summing amplitudes and its caption predicts zero probability at this detector.

| Competing reading | Initially | After the change |
|---|---|---|
| The prediction follows from coherent addition. | selected | rejected |
| The calculation instead uses the incoherent sum. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Combine | amplitudes | amplitudes | pass → fail |
| Pattern | zero in caption | zero in caption | pass (unchanged) |

**Why these senses matter**

- Combine · [coherent sum](../../tables/entries/quantum-alternatives.md) — With the stipulated coherence the contributions must be added before squaring.
- Pattern · [interference term](../../tables/entries/quantum-alternatives.md) — The claimed interference term must cancel both positive single-route probabilities to produce the zero in the caption.
- Context · [event probability](../../tables/entries/probability-risk-uncertainty.md) — The final probability refers to one specified detector outcome.

**Initial reading** · The predicted dark result fits the coherent experiment.

**Change one input** · A worksheet audit shows the author actually summed two nonzero single-route probabilities, leaving the zero in the caption.

**Quantity combined in the account** · amplitudes → separate probabilities. All other check inputs stay fixed.

**Revised reading** · That worksheet cannot yield the caption. Restore the coherent amplitude calculation.

Trace `dark-detector-initial` (complete) → `dark-detector-revised` (incomplete).

## Paired motion

**Do the two velocity sensors describe canceling motions of the platform parts?**

A model adds the signed velocities of two equal masses at corresponding phases. Its output is the numerator of their mean velocity. The parts oscillate at one frequency with equal peak speeds, measured along the same positive axis. The phase relation is unrecorded.

| Competing reading | Initially | After the change |
|---|---|---|
| The two contributions cancel throughout. | unresolved | selected |
| They rise and fall in step instead. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Combine | signed velocities | signed velocities | pass (unchanged) |
| Pattern | **unknown** | opposite throughout | unresolved → pass |

**Why these senses matter**

- Combine · [velocity](../../tables/entries/motion-measure.md) — Mass equality allows a common factor to be taken outside the momentum sum.
- Pattern · [phase](../../tables/entries/periodic-wave-quantity.md) — Sinusoidal velocities of equal amplitude cancel only with the appropriate phase relation.
- Context · [signed superposition](../../tables/entries/wave-superposition.md) — Signed contributions must be compared at common times.

**Initial reading** · Equal peak speeds alone leave the relation open.

**Change one input** · Synchronized traces show a half-cycle offset and opposite velocities at every instant in the run.

**Pattern on the diagnostic observation** · **unknown** → opposite throughout. All other check inputs stay fixed.

**Revised reading** · The signed velocities cancel and the mean stays zero even as the parts oscillate.

Trace `paired-motion-initial` (incomplete) → `paired-motion-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
