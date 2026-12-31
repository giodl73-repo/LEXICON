# Which days belong to this service measure?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-a-service-clock`

**For whom** · A service analyst reconciling the public promise with case histories.

Specify the event or task that starts the clock. Recover the included days under the published rule and compare with the limit, preserving any excluded time in a separate record.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Clock reconstructed from the file | matches | Clock named in the claim | — |
| Days | Days charged on that clock | is at most | Maximum allowed for this comparison | days |

**Where to stop** · A compliant service clock can coexist with a long wait for the person. The supplied limit governs only this comparison.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## First reply

**Can the office mark this request timely under its five-day answer standard?**

A desk counts from receipt to a substantive answer. The case meets ordinary conditions. A report lists four days to automatic acknowledgment without the answer date.

| Competing reading | Initially | After the change |
|---|---|---|
| The report establishes a timely answer. | rejected | selected |
| It times an earlier communication. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | acknowledgment | substantive answer | fail → pass |
| Days | 4 | 5 | pass (unchanged) |

**Why these senses matter**

- Basis · [standard endpoint](../../tables/entries/service-standard.md) — An automatic receipt is a separate event in the log.
- Days · [standard limit](../../tables/entries/service-standard.md) — The desk allows five elapsed days for the answer.
- Context · [target](../../tables/entries/evaluation-measure-scale-criterion.md) — The office sets a separate target for the percentage of timely cases.

**Initial reading** · Four days to acknowledgment cannot establish the response time to a substantive answer.

**Change one input** · The caseworker confirms the four-day stamp is on a signed answer. The automatic message was sent immediately.

**Clock reconstructed from the file** · acknowledgment → substantive answer. All other check inputs stay fixed.

**Revised reading** · This request qualifies as timely. A single request cannot settle the office's attainment rate.

Trace `first-reply-initial` (incomplete) → `first-reply-revised` (complete).

## Renewal queue

**May the renewal desk keep an eight-day open file outside its overdue count?**

The file was open at close on Friday. Eight chargeable days had passed. The entries initially classify it under the ten-day renewal standard.

| Competing reading | Initially | After the change |
|---|---|---|
| The file is within its allowance. | selected | rejected |
| It has already crossed the applicable limit. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | age at Friday close | age at Friday close | pass (unchanged) |
| Days | 8 | 10 | pass → fail |

**Why these senses matter**

- Basis · [pending age](../../tables/entries/case-backlog.md) — Later processing cannot alter the age at the snapshot.
- Days · [backlog allowance](../../tables/entries/case-backlog.md) — Ten days is the allowance on the first classification.
- Context · [waiting backlog](../../tables/entries/bottleneck-queue.md) — An item may still be waiting while it remains within time.

**Initial reading** · Leave it among pending files outside the overdue subset.

**Change one input** · The classification audit places this renewal in a seven-day service tier without changing its dates.

**Maximum allowed for this comparison** · 10 → 7. All other check inputs stay fixed.

**Revised reading** · Count one overdue file at Friday close. A changed allowance explains the difference.

Trace `renewal-queue-initial` (complete) → `renewal-queue-revised` (incomplete).

## Clarification slip

**Did the records office stay within a twelve-day limit?**

The office reports fourteen elapsed days on a calendar-day clock. Only documented requests for clarification may suspend it. The suspension register was unavailable.

| Competing reading | Initially | After the change |
|---|---|---|
| The chargeable time meets the limit. | unresolved | selected |
| The office may owe more days to the clock than allowed. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | calendar days | calendar days | pass (unchanged) |
| Days | **unknown** | 12 | unresolved → pass |

**Why these senses matter**

- Basis · [administrative calendar](../../tables/entries/administrative-clock.md) — The service rule uses consecutive calendar days.
- Days · [elapsed charge](../../tables/entries/administrative-clock.md) — The fourteen-day span needs the authorized deduction before comparison.
- Context · [duration](../../tables/entries/temporal-organization.md) — The case history records elapsed duration independently of the allowed exclusion.

**Initial reading** · Without the suspension register the fourteen days cannot be converted to chargeable time.

**Change one input** · The register documents a single qualifying pause of three days within the fourteen.

**Days charged on that clock** · **unknown** → 11. All other check inputs stay fixed.

**Revised reading** · Eleven chargeable days fit. The applicant still waited fourteen calendar days.

Trace `clarification-slip-initial` (incomplete) → `clarification-slip-revised` (complete).

## Document days

**Did the redesign bring applicant preparation down to two days or less?**

A pilot tracks days spent acquiring required documents. Its dashboard shows three days, measured from office intake to approval. The goal concerns preparation by the applicant.

| Competing reading | Initially | After the change |
|---|---|---|
| The available measure demonstrates the two-day goal. | rejected | rejected |
| The dashboard times the office instead. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | office processing | applicant preparation | fail (unchanged) |
| Days | 3 | 2 | fail → pass |

**Why these senses matter**

- Basis · [compliance effort](../../tables/entries/administrative-burden.md) — The work in question happens before office intake.
- Days · [burden distribution](../../tables/entries/administrative-burden.md) — The pilot sets a two-day ceiling for the applicant side.
- Context · [practical usability](../../tables/entries/effective-access.md) — Document collection affects whether the procedure is practically usable.

**Initial reading** · The clock follows the wrong participant. The office figure also exceeds two days.

**Change one input** · A corrected time export removes a duplicate day from the office interval.

**Days charged on that clock** · 3 → 2. All other check inputs stay fixed.

**Revised reading** · The number now fits the ceiling but still concerns office processing. Obtain the applicant log.

Trace `document-days-initial` (incomplete) → `document-days-revised` (incomplete).

## Return letter

**Can a resident count on a response from the named authority in seven days?**

The charter promises a response from the issuing authority. The file contains a letter dated six days after the request, attributed to that authority.

| Competing reading | Initially | After the change |
|---|---|---|
| The letter meets the local service promise. | selected | rejected |
| The letter came from a body outside the promise. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | issuing authority | issuing authority | pass → fail |
| Days | 6 | 7 | pass (unchanged) |

**Why these senses matter**

- Basis · [public authority](../../tables/entries/state-government-polity-administration-public-authority.md) — The charter assigns the reply to a specific public authority.
- Days · [response](../../tables/entries/interaction-request-response-correlation.md) — The response is paired with the original request to time the exchange.
- Context · [service promise](../../tables/entries/service-standard.md) — The promise specifies both a respondent and a service to be performed.

**Initial reading** · The attribution and interval support the promise as recorded.

**Change one input** · The signed original identifies an advisory office with no authority to issue this response.

**Clock reconstructed from the file** · issuing authority → advisory office. All other check inputs stay fixed.

**Revised reading** · The letter is prompt but cannot satisfy the named authority's commitment.

Trace `return-letter-initial` (complete) → `return-letter-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
