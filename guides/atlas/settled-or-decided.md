# What does the disposition actually settle?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `settled-or-decided`

**For whom** · A clinic tutor marking a file of invented disputes.

Name the outcome claimed. Identify the kind of act in the file and list the matters it expressly covers. Compare both with the outcome before describing an issue as settled or decided.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Act documented | matches | Act needed for this outcome | — |
| Extent | Matters reached | covers every item in | Matters in the proposed summary | — |

**Where to stop** · This reading describes the stated disposition. Enforcement and challenges to its validity require further authority.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Shared stage

**Have the clubs settled both rehearsal days?**

The club rule counts signed terms. A mediator proposes Monday and Tuesday in a single sheet sent to both clubs. The file labels it a recommendation.

| Competing reading | Initially | After the change |
|---|---|---|
| The clubs agreed to both days. | rejected | selected |
| The sheet records the mediator's proposal. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | recommendation | signed agreement | fail → pass |
| Extent | Monday, Tuesday | Monday, Tuesday | pass (unchanged) |

**Why these senses matter**

- Basis · [neutral role](../../tables/entries/dispute-resolution-process.md) — The mediator can facilitate but cannot impose a timetable.
- Extent · [party agreement](../../tables/entries/dispute-resolution-process.md) — The proposed scope matches the summary.
- Context · [formal competence](../../tables/entries/institutional-comparison.md) — The clubs reserved the act of acceptance to themselves.

**Initial reading** · The schedule covers both days but lacks documented assent.

**Change one input** · Both clubs supply the same sheet bearing their signatures of acceptance.

**Act documented** · recommendation → signed agreement. All other check inputs stay fixed.

**Revised reading** · Record the agreed days. The file does not establish performance of the schedule.

Trace `shared-stage-initial` (incomplete) → `shared-stage-revised` (complete).

## Banner storage

**Did the panel direct both storage and inspection until the hearing?**

The panel issued an interim order for the banner. The extract requires storage. The register has no inspection clause and marks the extract complete.

| Competing reading | Initially | After the change |
|---|---|---|
| Both acts are directed for the interval. | rejected | selected |
| The order currently establishes storage alone. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | interim direction | interim direction | pass (unchanged) |
| Extent | storage | storage, inspection | fail → pass |

**Why these senses matter**

- Basis · [provisional measure](../../tables/entries/interim-relief.md) — The abstract concerns a temporary measure.
- Extent · [required restraint](../../tables/entries/interim-relief.md) — The requested abstract includes an additional instruction.
- Context · [deontic obligation](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — The reader needs the acts the club is obliged to perform.

**Initial reading** · List storage and leave inspection out of the abstract.

**Change one input** · The signed order includes an inspection paragraph omitted from the extract.

**Matters reached** · storage → storage, inspection. All other check inputs stay fixed.

**Revised reading** · Include both temporary instructions. Title to the banner awaits the hearing.

Trace `banner-storage-initial` (incomplete) → `banner-storage-revised` (complete).

## Torn curtain

**Did the award compensate for fabric and labor?**

A signed award allocates compensation to fabric and labor in an attached schedule. The exercise distinguishes awards from amounts claimed.

| Competing reading | Initially | After the change |
|---|---|---|
| The panel compensated both components. | selected | rejected |
| One or both may appear only in the demand. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | compensatory award | compensatory award | pass → fail |
| Extent | fabric, labor | fabric, labor | pass (unchanged) |

**Why these senses matter**

- Basis · [award component](../../tables/entries/compensatory-damages.md) — The signed allocation identifies the payment's purpose.
- Extent · [recognized loss](../../tables/entries/compensatory-damages.md) — Both components are named in the schedule.
- Context · [legal remedy](../../tables/entries/law-legal-rule-precedent-judgment-remedy-enforcement.md) — The question concerns the remedy granted.

**Initial reading** · Report both components in the compensation entry.

**Change one input** · The clerk finds that the attached schedule is the claimant's estimate. The decision contains no allocation.

**Act documented** · compensatory award → claimant estimate. All other check inputs stay fixed.

**Revised reading** · Keep the amounts as requested costs. The approved split remains unknown.

Trace `torn-curtain-initial` (complete) → `torn-curtain-revised` (incomplete).

## Loss without blame

**Did the hearing assign responsibility for both losses?**

A club requires an express liability determination for each loss. The record lists a damaged frame and lost use of the room. The disposition page is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The custodian was held liable for both. | unresolved | rejected |
| The file may only describe harm. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | **unknown** | liability determination | unresolved → fail |
| Extent | frame damage, lost use | frame damage, lost use | pass (unchanged) |

**Why these senses matter**

- Basis · [normative liability](../../tables/entries/responsibility-answerability-blame-liability-excuse.md) — A liability finding would allocate responsibility for the losses.
- Extent · [prudential harm](../../tables/entries/good-benefit-welfare-harm-flourishing.md) — Both adverse effects appear in the hearing record.
- Context · [loss attribution](../../tables/entries/compensatory-damages.md) — Attribution of losses needs an explicit connection to the conduct.

**Initial reading** · The recorded harm leaves the determination unresolved.

**Change one input** · The recovered page reserves liability and confirms both losses.

**Act documented** · **unknown** → finding of harm alone. All other check inputs stay fixed.

**Revised reading** · Report the harm finding and the reservation. No liability decision is recorded.

Trace `loss-without-blame-initial` (incomplete) → `loss-without-blame-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
