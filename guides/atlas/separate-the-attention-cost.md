# What made performance drop on these trials?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `separate-the-attention-cost`

**For whom** · An instructor diagnosing a pattern of missed targets or slow responses.

Choose the comparison trials before interpreting the difference. Check the timing, expectation or task transition that distinguishes the accounts and verify comparable opportunities to respond.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Comparison | Trials being compared | matches | Contrast the interpretation needs | — |
| Controls | Features checked | covers every item in | Conditions needed to interpret the contrast | — |

**Where to stop** · A performance contrast is evidence for a pattern. Several underlying mechanisms can generate the same difference.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the lesson comparison isolate the effect of a bell?](#lecture-interruptions)

## Flag watch

**Do the missing umbrella reports come from an unannounced trial?**

The counters were asked only about flags before their first run. A separate group looking for umbrellas saw the umbrella in the same display. The counters missed it.

| Competing reading | Initially | After the change |
|---|---|---|
| The contrast supports an unexpected-object miss. | selected | rejected |
| The counters were already expecting the extra object. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | first unannounced run | first unannounced run | pass → fail |
| Controls | visible when sought, flag task | visible when sought, flag task | pass (unchanged) |

**Why these senses matter**

- Comparison · [expectation reset](../../tables/entries/inattentional-blindness.md) — Prior warning changes the task even on an otherwise identical display.
- Controls · [visibility control](../../tables/entries/inattentional-blindness.md) — Both detectability and an occupying task matter for the interpretation.
- Context · [scene alteration](../../tables/entries/change-blindness.md) — The display needs no comparison between a before and after image.

**Initial reading** · The unannounced miss with a visibility control fits the proposed pattern.

**Change one input** · The session index shows these particular reports actually came from the replay after the umbrella question.

**Trials being compared** · first unannounced run → warned replay. All other check inputs stay fixed.

**Revised reading** · These misses need another explanation. Surprise no longer distinguishes the trials.

Trace `flag-watch-initial` (complete) → `flag-watch-revised` (incomplete).

## Second letter

**Can the lower second-letter score be read as a lag effect?**

The same letters are balanced across short and long lags at one presentation rate. The short-lag score is lower. The export does not say how incorrect first reports were handled.

| Competing reading | Initially | After the change |
|---|---|---|
| The specified conditional comparison is available. | unresolved | selected |
| The export mixes trials outside the intended comparison. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | short versus long | short versus long | pass (unchanged) |
| Controls | **unknown** | correct first only, matched letters | unresolved → pass |

**Why these senses matter**

- Comparison · [target lag](../../tables/entries/attentional-blink.md) — The comparison changes separation within a rapid stream.
- Controls · [first target report](../../tables/entries/attentional-blink.md) — The proposed score is defined only after a correct first report with matched items.
- Context · [duration](../../tables/entries/temporal-organization.md) — The duration between onsets depends on both the number of items and the rate.

**Initial reading** · The lag contrast is visible but its conditioning is unknown.

**Change one input** · The analyst verifies the filter and item balance in both scoring files.

**Features checked** · **unknown** → correct first only, matched letters. All other check inputs stay fixed.

**Revised reading** · The lower short-lag score supports a timing pattern in the selected trials.

Trace `second-letter-initial` (incomplete) → `second-letter-revised` (complete).

## Sorting switch

**Does the 140-millisecond contrast estimate a local switch cost?**

A report compares switches in a mixed run with repeats in a pure run. Cue time and accuracy match. Repeats in the mixed run are recorded separately.

| Competing reading | Initially | After the change |
|---|---|---|
| The chosen comparison isolates local switching. | rejected | selected |
| It also changes the kind of block. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | switch to pure | switch to mixed repeat | fail → pass |
| Controls | cue time, accuracy | cue time, accuracy | pass (unchanged) |

**Why these senses matter**

- Comparison · [local switch cost](../../tables/entries/task-switch-cost.md) — The local contrast holds the mixed environment fixed.
- Controls · [preparation interval](../../tables/entries/task-switch-cost.md) — Preparation and errors could otherwise distort the latency comparison.
- Context · [single task baseline](../../tables/entries/divided-attention.md) — A single-task baseline can answer a different question about the mixed setting.

**Initial reading** · The reported gap includes a block difference.

**Change one input** · The analyst compares switches with repetitions from the mixed run itself. The gap becomes 90 milliseconds.

**Trials being compared** · switch to pure → switch to mixed repeat. All other check inputs stay fixed.

**Revised reading** · The revised contrast estimates the local cost under those conditions.

Trace `sorting-switch-initial` (incomplete) → `sorting-switch-revised` (complete).

## Lecture interruptions

**Does the lesson comparison isolate the effect of a bell?**

Two groups hear the same recording at the same volume. Only one recording includes a bell. Both groups are supposed to count unfamiliar words. The instructions have yet to be checked.

| Competing reading | Initially | After the change |
|---|---|---|
| The bell is the only planned difference in the listening task. | unresolved | rejected |
| The groups were also given different listening tasks. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | bell versus quiet | bell versus quiet | pass (unchanged) |
| Controls | **unknown** | same instructions, same volume | unresolved → fail |

**Why these senses matter**

- Comparison · [instructional interruption](../../tables/entries/instructional-time.md) — The comparison needs the interruption to vary.
- Controls · [experimental manipulation](../../tables/entries/experimental-comparison.md) — A different listening target would add a second manipulation.
- Context · [focal demand](../../tables/entries/inattentional-blindness.md) — The focal task determines which sounds are relevant to the listener.

**Initial reading** · The recordings match apart from the bell. The task instruction is unresolved.

**Change one input** · One group was told to count names and the other to count unfamiliar words.

**Features checked** · **unknown** → same volume. All other check inputs stay fixed.

**Revised reading** · The bell is confounded with the assigned listening task.

Trace `lecture-interruptions-initial` (incomplete) → `lecture-interruptions-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
