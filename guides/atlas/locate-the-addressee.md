# Who is being invited or addressed?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-the-addressee`

**For whom** · Someone interpreting a welcome, invitation or greeting.

List the people the description could concern. Decide who is actually addressed, then test the proposed reading of the words or gesture for that person. Keep those being talked about on a separate list.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Party | People covered by the act | includes | Person named in the claim | — |
| Force | Function established in context | matches | Function attributed to the act | — |

**Where to stop** · A form of address supplies clues to a relationship. It rarely establishes a person's feelings, social rank or willingness to take part.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the roster show that the treasurer agreed to sing?](#choir-roster)

## Guest seat

**Was the visiting historian invited to give a reflection?**

The event chair sends the historian and poet a note inviting them to listen to a reflection by the host. A seat is reserved for each guest.

| Competing reading | Initially | After the change |
|---|---|---|
| The invitation offers the historian a speaking role. | rejected | selected |
| The invitation offers the historian a seat as a listener. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Party | historian, poet | historian | pass (unchanged) |
| Force | listening | speaking | fail → pass |

**Why these senses matter**

- Party · [guest invitation](../../tables/entries/interreligious-hospitality.md) — The historian is one of the named guests.
- Force · [guest role](../../tables/entries/interreligious-hospitality.md) — A reserved seat is consistent with either role.
- Context · [scope of the request](../../tables/entries/spiritual-care-request.md) — The scope of a request depends on the act it names.

**Initial reading** · This note makes the historian a listener.

**Change one input** · A replacement invitation asks both named guests to give a reflection instead.

**Function established in context** · listening → speaking. All other check inputs stay fixed.

**Revised reading** · The historian now has an explicit invitation to speak. Acceptance remains a separate question.

Trace `guest-seat-initial` (incomplete) → `guest-seat-revised` (complete).

## Talking of sensei

**Does this predicate mark respect toward the teacher?**

A student speaks to a classmate about the teacher's arrival. A language tutor identifies the predicate as respectful toward its subject.

| Competing reading | Initially | After the change |
|---|---|---|
| The predicate marks respect toward the teacher. | selected | rejected |
| Another person is the subject of that respectful form. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Party | teacher | teacher | pass → fail |
| Force | referent respect | referent respect | pass (unchanged) |

**Why these senses matter**

- Party · [honorific referent](../../tables/entries/japanese-honorifics.md) — The subject key assigns the act of arriving to the teacher.
- Force · [respectful predicate](../../tables/entries/japanese-honorifics.md) — The annotation concerns the actor, independently of the style used with the classmate.
- Context · [person deixis](../../tables/entries/deixis.md) — The addressee and the third person referred to can occupy different roles.

**Initial reading** · The teacher is the person described by the respectful predicate.

**Change one input** · A preceding question, restored in the transcript, identifies the omitted subject as the visiting author. The teacher is mentioned only as host.

**People covered by the act** · teacher → visiting author. All other check inputs stay fixed.

**Revised reading** · The respectful expression concerns the visiting author. The classmate remains the listener.

Trace `talking-of-sensei-initial` (complete) → `talking-of-sensei-revised` (incomplete).

## Platform call

**Does vous address the conductor alone?**

A station announcement uses vous. A direction says the speaker turns to the conductor and the driver together.

| Competing reading | Initially | After the change |
|---|---|---|
| The conductor receives singular address. | rejected | unresolved |
| The conductor is among several recipients. | selected | unresolved |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Party | conductor | conductor | pass (unchanged) |
| Force | plural | singular | fail → unresolved |

**Why these senses matter**

- Party · [intended recipients](../../tables/entries/french-forms-of-address.md) — The conductor is included in the addressed party.
- Force · [address number](../../tables/entries/french-forms-of-address.md) — The direction explicitly groups the two as recipients.
- Context · [lexical ambiguity](../../tables/entries/ambiguity-vagueness.md) — A form with more than one reading can be clarified by its surroundings.

**Initial reading** · Both people are addressed in this turn.

**Change one input** · The stage editor retracts the number annotation. A corrected direction names the conductor as a recipient but leaves open whether the driver is included.

**Function established in context** · plural → **unknown**. All other check inputs stay fixed.

**Revised reading** · The conductor remains a recipient. The pronoun alone leaves the number open.

Trace `platform-call-initial` (incomplete) → `platform-call-revised` (incomplete).

## Choir roster

**Does the roster show that the treasurer agreed to sing?**

A committee lists the treasurer among people invited to sing. Its minutes speak of an obligation to help and record an explicit voluntary yes to singing from each listed person.

| Competing reading | Initially | After the change |
|---|---|---|
| The treasurer agreed to this performance. | selected | rejected |
| The record gives an expectation without agreement. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Party | treasurer, secretary | treasurer | pass (unchanged) |
| Force | voluntary agreement | voluntary agreement | pass → fail |

**Why these senses matter**

- Party · [consent](../../tables/entries/consent-assent-refusal-withdrawal-revocation.md) — The treasurer is explicitly included.
- Force · [moral demand](../../tables/entries/moral-dilemma.md) — The minutes distinguish the invitation from the duty asserted by the committee.
- Context · [voluntary choice](../../tables/entries/interreligious-hospitality.md) — Being free to decline matters when interpreting the response.

**Initial reading** · The explicit yes supports agreement to this performance only.

**Change one input** · The secretary corrects the record. The yes column marked those expected to help, and no responses were recorded.

**Function established in context** · voluntary agreement → stated duty. All other check inputs stay fixed.

**Revised reading** · A stated obligation supplies no answer from the treasurer.

Trace `choir-roster-initial` (complete) → `choir-roster-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
