# Who can hear the words and who knows what they mean?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `map-the-audience`

**For whom** · A director comparing two readings of a dramatic speech.

Identify the dramatic speaker or role. List the people the scene allows to know the fact in question. Check separately for a listener whose knowledge would defeat the reading.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Speaker | Role in the scene | matches | Role assumed in the interpretation | — |
| Access | Parties with access | shares nothing with | Parties the reading excludes | — |

**Where to stop** · Hearing words, believing them and knowing their implications can differ. A staging convention supplies only the access it actually establishes.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the promise bind the fictional envoy in the private scene?](#painted-envoy)

## Empty chest

**Does the captain's boast rely on dramatic irony?**

The audience watches a chest emptied. The captain, absent during the act, later boasts about the treasure inside. Only the audience and a porter know it is gone.

| Competing reading | Initially | After the change |
|---|---|---|
| The captain speaks in ignorance of the loss. | selected | rejected |
| The captain already knows the chest is empty. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Speaker | captain | captain | pass (unchanged) |
| Access | audience, porter | captain | pass → fail |

**Why these senses matter**

- Speaker · [ironic speaker](../../tables/entries/dramatic-irony.md) — The relevant knowledge belongs to the person making the boast.
- Access · [character access](../../tables/entries/dramatic-irony.md) — The proposed irony requires the captain to lack the fact already shown.
- Context · [narrative disclosure](../../tables/entries/plot-function.md) — An earlier disclosure can color a later speech.

**Initial reading** · The audience has a reason to hear the boast differently from its speaker.

**Change one input** · A restored scene shows the porter warning the captain before the boast.

**Parties with access** · audience, porter → audience, porter, captain. All other check inputs stay fixed.

**Revised reading** · The gap about the chest has closed. A deliberate bluff is now possible.

Trace `empty-chest-initial` (complete) → `empty-chest-revised` (incomplete).

## Open council

**Can the queen's calculation be played as private thought in this version?**

The queen weighs two courses aloud. The audience and council hear her and a councilor answers. The proposed staging requires the council to have no access.

| Competing reading | Initially | After the change |
|---|---|---|
| The scene keeps the calculation private from the council. | rejected | selected |
| The council hears it as part of the debate. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Speaker | queen | queen | pass (unchanged) |
| Access | audience, council | council | fail → pass |

**Why these senses matter**

- Speaker · [reflecting role](../../tables/entries/soliloquy.md) — The staging concerns the queen's calculation.
- Access · [soliloquy access](../../tables/entries/soliloquy.md) — The response acknowledges that the council heard the alternatives.
- Context · [indirect characterization](../../tables/entries/characterization.md) — The way a speaker weighs options helps characterize the role.

**Initial reading** · The answer places the words within the debate.

**Change one input** · A rehearsal revision moves the council's entrance and reply to a later exchange after the calculation.

**Parties with access** · audience, council → audience. All other check inputs stay fixed.

**Revised reading** · The revised staging allows the calculation to be heard as private deliberation.

Trace `open-council-initial` (incomplete) → `open-council-revised` (complete).

## Covered cup

**Does the aside keep the warning from the guest?**

The cook turns to a page and warns about a covered cup. The director wants the guest excluded. The script gives no hearing convention and the actors have not fixed it.

| Competing reading | Initially | After the change |
|---|---|---|
| The guest misses the warning. | unresolved | selected |
| The guest hears the warning. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Speaker | cook | cook | pass (unchanged) |
| Access | **unknown** | guest | unresolved → pass |

**Why these senses matter**

- Speaker · [aside source](../../tables/entries/dramatic-aside.md) — The warning belongs to the cook's turn.
- Access · [excluded hearer](../../tables/entries/dramatic-aside.md) — Presence in the scene cannot decide access.
- Context · [illocutionary directive](../../tables/entries/illocutionary-force-speech-acts.md) — A warning can direct one listener's action while others remain unaware.

**Initial reading** · Leave both readings open until the production resolves the direction.

**Change one input** · The director marks the remark for the page and the audience only.

**Parties with access** · **unknown** → page, audience. All other check inputs stay fixed.

**Revised reading** · This staging excludes the guest. The page can act on the warning.

Trace `covered-cup-initial` (incomplete) → `covered-cup-revised` (complete).

## Painted envoy

**Does the promise bind the fictional envoy in the private scene?**

A performer discusses the envoy's promise with a friend outside the council's hearing. The transcript labels the words as a rehearsal comment in the performer's own voice. The disputed reading puts the promise inside the scene.

| Competing reading | Initially | After the change |
|---|---|---|
| The scene presents the envoy making the private promise. | rejected | selected |
| The rehearsal comment describes a possible promise. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Speaker | performer | envoy | fail → pass |
| Access | friend | council | pass (unchanged) |

**Why these senses matter**

- Speaker · [persona](../../tables/entries/persona-self-presentation-mask-disguise-avatar.md) — The public identity of the actor and the role in the scene differ.
- Access · [illocutionary commissive](../../tables/entries/illocutionary-force-speech-acts.md) — This reading locates the commitment in a private exchange.
- Context · [aside addressee](../../tables/entries/dramatic-aside.md) — A designated listener helps distinguish a personal remark from an announcement.

**Initial reading** · The exclusion fits. The performer is still discussing the line outside the role.

**Change one input** · A direction places the same words in character as the envoy speaking to the friend.

**Role in the scene** · performer → envoy. All other check inputs stay fixed.

**Revised reading** · The fictional commitment is now addressed to the friend. It gives no evidence of the actor's intentions.

Trace `painted-envoy-initial` (incomplete) → `painted-envoy-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
