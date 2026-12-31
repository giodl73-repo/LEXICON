# Which answer can a small summary guarantee?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-a-memory-shortcut`

**For whom** · An engineer deciding when a compact lookup can replace a full record.

State exactly which question the summary answers. List errors the design can make under its update rules and reject the shortcut when one of those errors would decide the case.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Target | Question answered | matches | Question needed | — |
| Hazards | Possible errors or losses | shares nothing with | Errors that defeat this use | — |

**Where to stop** · A one-sided guarantee depends on the actual update history. An accurate total can coexist with complete ignorance of who contributed to it.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Archive bypass

**Can a clear bit spare an archive lookup?**

Every identifier in last night’s archive entered a new filter. The reader skips the archive on a negative and checks every positive against the records.

| Competing reading | Initially | After the change |
|---|---|---|
| A negative is sufficient to skip this archive. | selected | rejected |
| A skipped identifier could already be present. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | archive membership | archive membership | pass (unchanged) |
| Hazards | false positive | false negative | pass → fail |

**Why these senses matter**

- Target · [filter population](../../tables/entries/bloom-membership.md) — The inspected archive is precisely the set used to fill the filter.
- Hazards · [filter collision](../../tables/entries/bloom-membership.md) — An extra lookup costs time. Only a missed member defeats the bypass.
- Context · [false negative cell](../../tables/entries/classification-threshold.md) — A false negative would hide an item that the full archive contains.

**Initial reading** · The filter can add work on a new identifier but cannot hide a member under these updates.

**Change one input** · A maintenance job begins clearing shared bits while the archive stays unchanged.

**Possible errors or losses** · false positive → false positive, false negative. All other check inputs stay fixed.

**Revised reading** · A cleared bit can now belong to a retained key. Resume full lookups.

Trace `archive-bypass-initial` (complete) → `archive-bypass-revised` (incomplete).

## Repeated ticket

**May the scanner mark a ticket as previously presented on a cache hit?**

Ticket numbers are unique within this show. The cache starts empty for the show, compares full numbers before replacement and sometimes evicts a number.

| Competing reading | Initially | After the change |
|---|---|---|
| A hit proves an earlier presentation at this show. | selected | rejected |
| A hit can also arise on a first presentation. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | previous presentation | previous presentation | pass (unchanged) |
| Hazards | forgotten repeat | false repeat | pass → fail |

**Why these senses matter**

- Target · [retained hit](../../tables/entries/bounded-key-cache.md) — A hit compares the incoming ticket with a genuinely retained earlier number.
- Hazards · [forgotten repeat](../../tables/entries/bounded-key-cache.md) — Missing a repeat is allowed by this particular claim. Inventing one is decisive.
- Context · [namespace](../../tables/entries/identity-naming-classification-versioning.md) — The show defines the namespace in which a number is unique.

**Initial reading** · Replacement weakens misses while exact hits remain evidence.

**Change one input** · The vendor switches to comparing only the final two digits.

**Possible errors or losses** · forgotten repeat → forgotten repeat, false repeat. All other check inputs stay fixed.

**Revised reading** · Two different tickets can now coincide. A hit calls for the full record.

Trace `repeated-ticket-initial` (complete) → `repeated-ticket-revised` (incomplete).

## Attendance estimate

**Is the weekly sketch enough for the planning chart?**

The chart asks for a rough count of distinct badges. The sketch represents all scans. A policy note about allowed approximation is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The estimate meets the chart requirement. | unresolved | rejected |
| The chart needs a more exact record. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | distinct badges | distinct badges | pass (unchanged) |
| Hazards | approximation, no roster | **unknown** | unresolved → fail |

**Why these senses matter**

- Target · [cardinality estimate](../../tables/entries/distinct-count-sketch.md) — Repeated scans do not change the unit requested.
- Hazards · [sketch uncertainty](../../tables/entries/distinct-count-sketch.md) — The owner must say which losses invalidate the chart.
- Context · [set cardinality](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — A set counts each badge once however often it appears.

**Initial reading** · The target agrees. The acceptable error still needs confirmation.

**Change one input** · The chart owner supplies a rule requiring an exact integer count of unique badges.

**Errors that defeat this use** · **unknown** → approximation. All other check inputs stay fixed.

**Revised reading** · The sketch alone cannot certify an exact result.

Trace `attendance-estimate-initial` (incomplete) → `attendance-estimate-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
