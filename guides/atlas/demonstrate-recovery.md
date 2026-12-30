# Can we actually get this collection back?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `demonstrate-recovery`

**For whom** · A custodian evaluating a preservation promise before trusting the only working copy to it.

Pick a loss scenario and a named version. Check which independent evidence remains after that loss, then inspect a trial recovery of the intended object against a stated acceptance rule.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Survives | Resources available after the loss | covers every item in | Required recovery resources | — |
| Trial | Result of the relevant trial | matches | Required result | — |

**Where to stop** · Recovery of one item cannot prove every item usable. A matching file can still need software, fonts or descriptive context.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the field team use the handover kit without the office server?](#field-handover)

## Lost bag

**Could the family recover the original and its edit after losing the camera bag?**

The bag holds a laptop and a drive. A remote copy contains the raw photo and its edit file. A relative restored the raw file alone during the trial.

| Competing reading | Initially | After the change |
|---|---|---|
| The remote copy has demonstrated a complete recovery. | rejected | selected |
| The trial has yet to demonstrate the edited photograph. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Survives | raw, edit file | raw, edit file | pass (unchanged) |
| Trial | raw alone | edited image | fail → pass |

**Why these senses matter**

- Survives · [independent copy](../../tables/entries/independent-storage-copy.md) — Both objects survive the stated loss.
- Trial · [retrieval trial](../../tables/entries/independent-storage-copy.md) — The requested result needs the editing instructions applied to the original.
- Context · [preservation master](../../tables/entries/preservation-surrogate.md) — The master is the high-resolution source, distinct from a preview.

**Initial reading** · Both files are present but the reconstruction remains untested.

**Change one input** · The relative restores both files and reproduces the approved edited image on a second machine.

**Result of the relevant trial** · raw alone → edited image. All other check inputs stay fixed.

**Revised reading** · That image passes the recovery trial. Other formats still need sampling.

Trace `lost-bag-initial` (incomplete) → `lost-bag-revised` (complete).

## Map replica

**Can the second map file replace a damaged master byte for byte?**

The intake register survives separately with the map identifier and method. The second replica has been measured but the result page is absent.

| Competing reading | Initially | After the change |
|---|---|---|
| The replica passes the intake comparison. | unresolved | selected |
| The replica fails the comparison and needs investigation. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Survives | identifier, method, intake value | identifier, method, intake value | pass (unchanged) |
| Trial | **unknown** | match | unresolved → pass |

**Why these senses matter**

- Survives · [fixity baseline](../../tables/entries/file-fixity.md) — The comparison must refer to this map under the same procedure.
- Trial · [fixity comparison](../../tables/entries/file-fixity.md) — Opening normally would not answer the question about bytes.
- Context · [chain of custody](../../tables/entries/archival-provenance.md) — Chain of custody connects the intake record to the named object.

**Initial reading** · The reference exists. The actual comparison remains unknown.

**Change one input** · The custodian retrieves the report showing the second file matches the recorded value.

**Result of the relevant trial** · **unknown** → match. All other check inputs stay fixed.

**Revised reading** · Use this replica as a recovery candidate for the recorded bytes.

Trace `map-replica-initial` (incomplete) → `map-replica-revised` (complete).

## Library restart

**Did the library meet both objectives in the practice outage?**

The drill requires all records through eleven and a working search by twelve thirty. The restored snapshot includes the eleven o’clock records. Staff can log in at twelve twenty but cannot submit a search by the deadline.

| Competing reading | Initially | After the change |
|---|---|---|
| The drill meets the two objectives. | rejected | selected |
| The service misses the resumption objective. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Survives | through eleven | through eleven | pass (unchanged) |
| Trial | login only | working search | fail → pass |

**Why these senses matter**

- Survives · [recoverable point](../../tables/entries/restore-objectives.md) — The recovered state reaches the required cutoff.
- Trial · [restored service](../../tables/entries/restore-objectives.md) — The agreed task requires submitting and receiving a result.
- Context · [recovery](../../tables/entries/dependability-reliability-availability-resilience.md) — Recovery concerns restoration of the required capability.

**Initial reading** · The records survived but login did not restore the service in time.

**Change one input** · A repeat trial returns a valid catalog result at twelve twenty-five from the same snapshot.

**Result of the relevant trial** · login only → working search. All other check inputs stay fixed.

**Revised reading** · Both the data cutoff and resumption target hold in this drill.

Trace `library-restart-initial` (incomplete) → `library-restart-revised` (complete).

## Field handover

**Can the field team use the handover kit without the office server?**

The kit contains a route list and a viewing copy of the map. The map opens offline, but the labels appear only as gray boxes. The crew must read the crossing names.

| Competing reading | Initially | After the change |
|---|---|---|
| The kit supports the offline task. | rejected | selected |
| The viewing copy fails a required part of the task. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Survives | route list, map | route list, map | pass (unchanged) |
| Trial | unreadable names | readable names | fail → pass |

**Why these senses matter**

- Survives · [handoff content](../../tables/entries/operational-handoff.md) — Both handover items have to travel with the crew.
- Trial · [access derivative](../../tables/entries/preservation-surrogate.md) — The access derivative must carry legible labels on the field device.
- Context · [retrieval trial](../../tables/entries/independent-storage-copy.md) — A practical retrieval trial tests the consequence of losing the usual source.

**Initial reading** · Opening the map alone leaves the crossings unidentified.

**Change one input** · An export with the lettering included is read successfully on the same disconnected device.

**Result of the relevant trial** · unreadable names → readable names. All other check inputs stay fixed.

**Revised reading** · The team can identify the named crossings from the kit.

Trace `field-handover-initial` (incomplete) → `field-handover-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
