# Are two witnesses really two?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `independent-witnesses`

**For whom** · A researcher testing whether agreement adds independent support.

Write down the narrow assertion on which the accounts agree. Trace each account back through interviews, copies and custody to its information sources. Compare the source chains only for that assertion.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Claim | Second account concerns | matches | First account concerns | — |
| Roots | Second information chain | shares nothing with | First information chain | — |

**Where to stop** · Independence here concerns known information routes. Different names, shelves and publishers can conceal dependence. A missing route remains open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Harbor bell

**Do a diary and a broadside independently date the harbor alarm?**

Both give noon for the first bell. The diarist was on the quay. The editor credited a reporter, but the reporter left no source note.

| Competing reading | Initially | After the change |
|---|---|---|
| The two reports draw on separate observations of the bell. | unresolved | rejected |
| The reporter obtained the time from the diarist. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | first bell | first bell | pass (unchanged) |
| Roots | **unknown** | diarist | unresolved → fail |

**Why these senses matter**

- Claim · [shared assertion](../../tables/entries/historical-corroboration.md) — The assertions concern the same signal.
- Roots · [transmission chain](../../tables/entries/testimony-dependence.md) — A person who passes a message on may add no new observation of the event.
- Context · [credibility](../../tables/entries/trust-credibility-reputation-legitimacy-reliance.md) — A credible reporter can repeat a credible diarist without contributing another independent source.

**Initial reading** · The agreement survives, but independence is open. Locate the reporter’s notes before increasing the weight of the time claim.

**Change one input** · A notebook quotes the diarist as the sole source of the hour.

**Second information chain** · **unknown** → reporter, diarist. All other check inputs stay fixed.

**Revised reading** · Count one information route for the hour. The broadside still establishes that the story circulated.

Trace `harbor-bell-initial` (incomplete) → `harbor-bell-revised` (incomplete).

## Two minutes

**Do the union and employer archives supply separate accounts of a walkout?**

The union folder has a clerk’s carbon. The employer’s register contains the same clerk’s wording and initials on the page for the dock stoppage.

| Competing reading | Initially | After the change |
|---|---|---|
| Opposing parties independently described the event. | rejected | selected |
| Both archives preserved a single negotiated minute. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | dock stoppage | dock stoppage | pass (unchanged) |
| Roots | joint clerk | joint clerk | fail → pass |

**Why these senses matter**

- Claim · [primary historical evidence](../../tables/entries/historical-source-role.md) — Both records name the dock and shift.
- Roots · [archival creator](../../tables/entries/archival-provenance.md) — The same office created both pages despite separate custody.
- Context · [provenance](../../tables/entries/claim-evidence.md) — The two folders differ in custody while sharing a creator. Provenance lets the reader make both statements.

**Initial reading** · Two custodians establish separate preservation histories. Credit one account pending a separate reporting route.

**Change one input** · The supposed copy turns out to be a later insert. The original employer entry comes from a gatekeeper’s own tally.

**Second information chain** · joint clerk → gatekeeper. All other check inputs stay fixed.

**Revised reading** · The gate tally supplies a second route for the stoppage. Its count of departures still cannot identify the workers’ motives.

Trace `two-minutes-initial` (incomplete) → `two-minutes-revised` (complete).

## Namesake bridge

**Can these two interviews corroborate the demolition of West Bridge?**

A retired driver remembers West Bridge coming down. A carpenter names the bridge too, and the transcript associates the name with a neighboring town. Each describes work they personally saw.

| Competing reading | Initially | After the change |
|---|---|---|
| Two trades witnessed the same demolition. | rejected | selected |
| The oral histories preserve different losses under one name. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | West Bridge at Lake | West Bridge at Mill | fail → pass |
| Roots | carpenter | driver | pass (unchanged) |

**Why these senses matter**

- Claim · [authority qualifier](../../tables/entries/name-authority-control.md) — The town qualifier resolves a name collision.
- Roots · [remembered experience](../../tables/entries/oral-history-testimony.md) — Each speaker reports direct observation.
- Context · [named feature](../../tables/entries/historical-toponymy.md) — A crossing and a contractor’s address denote different features.

**Initial reading** · Keep the events separate. A recorded location or a sketch matters more here than another repeated name.

**Change one input** · The carpenter points to the Mill crossing on a period plan and explains that Lake was the contractor’s address.

**Second account concerns** · West Bridge at Lake → West Bridge at Mill. All other check inputs stay fixed.

**Revised reading** · The locations now align. Use the accounts together for demolition, retaining any disagreement about the day.

Trace `namesake-bridge-initial` (incomplete) → `namesake-bridge-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
