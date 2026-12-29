# When does a teaching bind?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `binding-teaching`

**For whom** · An editor describing the standing of a religious text or utterance.

Identify the community whose practice is at issue. Ask which body or tradition recognizes the speaker for this purpose. Compare the exact status it confers with the status the description claims.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Mandate | Recognized sphere | matches | Sphere in the claim | — |
| Standing | Statuses actually conferred | includes | Status asserted | — |

**Where to stop** · Use the community’s recorded distinctions. Witnessing a practice establishes neither universal assent nor the truth of a revelation.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Winter readings

**Does the winter reading list settle which texts belong to the canon?**

A congregation reads the same travel account each winter. Its own register labels the account suitable for reading. Teachers disagree about whether that makes it scripture.

| Competing reading | Initially | After the change |
|---|---|---|
| Repeated public reading establishes inclusion. | rejected | rejected |
| The list authorizes use while leaving a separate canon intact. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Mandate | local assembly | local assembly | pass (unchanged) |
| Standing | public reading | canonical inclusion | fail → pass |

**Why these senses matter**

- Mandate · [interpretive jurisdiction](../../tables/entries/exegesis-authority.md) — Only the assembly’s classification is at issue.
- Standing · [canonical inclusion](../../tables/entries/scripture-canon.md) — A place on the reading list establishes a use, leaving canonical inclusion to its own record.
- Context · [membership rule](../../tables/entries/collection-identity-membership-arrangement-completeness.md) — Ask which list sets membership and which list assigns a use to each selected work.

**Initial reading** · Report public reading and seek the list that controls inclusion. Frequency alone does not change standing.

**Change one input** · The assembly’s closed list of canonical works includes this account under an older title.

**Statuses actually conferred** · public reading → public reading, canonical inclusion. All other check inputs stay fixed.

**Revised reading** · The title match supplies local inclusion. Cite the canon list for status and the reading list for use.

Trace `winter-readings-initial` (incomplete) → `winter-readings-revised` (complete).

## Traveling commentary

**Must a visiting teacher endorse a commentator’s account of a difficult passage?**

The district teaching handbook requires instructors to affirm the commentary’s reading. The visitor’s school uses the same handbook but its district affiliation is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The district rule applies to this visiting teacher. | unresolved | selected |
| The school may adopt it as a resource without adopting district obligations. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Mandate | **unknown** | north district | unresolved → pass |
| Standing | instructor assent | instructor assent | pass (unchanged) |

**Why these senses matter**

- Mandate · [interpretive jurisdiction](../../tables/entries/exegesis-authority.md) — The relevant mandate is the teacher’s placement.
- Standing · [required assent](../../tables/entries/doctrine-opinion.md) — The handbook expressly states what an instructor affirms.

**Initial reading** · Quote the requirement conditionally until the appointment’s scope is known.

**Change one input** · An appointment letter enrolls this visitor as a north district instructor for the term.

**Recognized sphere** · **unknown** → north district. All other check inputs stay fixed.

**Revised reading** · The rule now reaches this appointment. It establishes an institutional expectation, leaving private conviction open.

Trace `traveling-commentary-initial` (incomplete) → `traveling-commentary-revised` (complete).

## Recorded dream

**Does the scribe’s account count as a commission to speak for the group?**

A scribe copied a traveler’s account of a dream. A local circle entered the account in its book of testimony and recorded no other standing for it.

| Competing reading | Initially | After the change |
|---|---|---|
| The traveler was charged to speak for the circle. | unresolved | selected |
| The circle received a personal account without appointing a messenger. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Mandate | local circle | local circle | pass (unchanged) |
| Standing | received testimony | public commission | fail → pass |

**Why these senses matter**

- Mandate · [textual transmission](../../tables/entries/revelation-transmission.md) — The copy preserves what this circle received.
- Standing · [prophetic commission](../../tables/entries/prophecy-divination.md) — A claim of reception and a charge to speak are different records.

**Initial reading** · Describe the transmission and ask for a charge or recognized commissioning act.

**Change one input** · A signed continuation directs the traveler to deliver the message on behalf of the circle.

**Statuses actually conferred** · received testimony → received testimony, public commission. All other check inputs stay fixed.

**Revised reading** · The continuation warrants reporting a local commission. The underlying experience remains the traveler’s report.

Trace `recorded-dream-initial` (incomplete) → `recorded-dream-revised` (complete).

## Festival petition

**Does the annual petition commit members to one explanation of a failed harvest?**

An association asks for rain in an annual address. Its teaching rule treats explanations of drought as permitted opinions. A leaflet offers one explanation in emphatic language.

| Competing reading | Initially | After the change |
|---|---|---|
| Joining the petition by itself demonstrates assent to the leaflet. | rejected | rejected |
| Speakers can join in a request while differing about its premise. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Mandate | festival association | festival association | pass (unchanged) |
| Standing | permitted opinion | required teaching | fail → pass |

**Why these senses matter**

- Mandate · [petitionary prayer](../../tables/entries/prayer-devotional-address.md) — Read the speech act within its own gathering.
- Standing · [theological opinion](../../tables/entries/doctrine-opinion.md) — The governing rule classifies the explanation separately.
- Context · [illocutionary directive](../../tables/entries/illocutionary-force-speech-acts.md) — Asking for rain and asserting a cause of drought perform different communicative acts.

**Initial reading** · Report a shared request. Look to the teaching rule before attributing uniform belief to participants.

**Change one input** · An amended rule effective for this festival explicitly adds that explanation to required teaching.

**Statuses actually conferred** · permitted opinion → required teaching. All other check inputs stay fixed.

**Revised reading** · Members now face a stated requirement. The amendment changes their formal obligation without proving that any speaker believes the claim.

Trace `festival-petition-initial` (incomplete) → `festival-petition-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
