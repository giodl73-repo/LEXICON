# What supports the description of this sacred object?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `attribute-the-use`

**For whom** · A museum writer separating a material description from an account of religious use.

Identify the physical object. Require evidence for who described its use and the occasion on which that use is reported. Attribute the account at the level the source supports.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Object | Item described in the record | matches | Item named in the claim | — |
| Account | Documented particulars | covers every item in | Evidence required for this use | — |

**Where to stop** · This comparison can connect an object with an account. It does not authenticate a relic, evaluate devotion or prescribe how an object should be treated.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the exhibit call this folded bird a sign of welcome?](#paper-bird)

## Silver cover

**Does the diary document devotional use of the small icon?**

A diary entry describes a procession and a particular act of veneration. The catalog connects the passage to a large panel on the same shelf. The label concerns the small panel.

| Competing reading | Initially | After the change |
|---|---|---|
| The account supports the label on the small icon. | rejected | selected |
| The catalog links the act to a different object. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | large panel | small panel | fail → pass |
| Account | diary, procession, act | diary, procession, act | pass (unchanged) |

**Why these senses matter**

- Object · [icon carrier](../../tables/entries/devotional-icon.md) — The image is one of two with the same subject.
- Account · [veneration account](../../tables/entries/devotional-icon.md) — The account identifies the witness, setting and action.
- Context · [devotional focus](../../tables/entries/shrine-presence.md) — A devotional focus is more specific than the larger setting in which it appears.

**Initial reading** · The account concerns a devotional act. The linked panel differs.

**Change one input** · An inventory key identifies the diarist's silver cover as belonging to the small panel.

**Item described in the record** · large panel → small panel. All other check inputs stay fixed.

**Revised reading** · The passage supports the label for this panel on that occasion.

Trace `silver-cover-initial` (incomplete) → `silver-cover-revised` (complete).

## Scroll number

**Does the exhibition file identify scroll two as the reading copy?**

An inventory lists scroll two. A service record names the public reader and portion. A signed note explicitly identifies scroll two as the one the reader used at the desk.

| Competing reading | Initially | After the change |
|---|---|---|
| The file identifies the scroll used by the reader. | selected | rejected |
| The scroll is documented in the collection without a link to this reading. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | scroll two | scroll two | pass (unchanged) |
| Account | reader, portion, desk note | reader, portion, desk note | pass → fail |

**Why these senses matter**

- Object · [scroll identity](../../tables/entries/ritual-scroll.md) — The label refers to a numbered object.
- Account · [public reading](../../tables/entries/ritual-scroll.md) — The note connects the named item to the act of reading.
- Context · [local reading record](../../tables/entries/lectionary-selection.md) — An actual reading can be documented separately from the appointed passage.

**Initial reading** · The signed note supplies the link between the scroll and the recorded reading.

**Change one input** · A review shows the desk note belonged to another date. The page for this service names no object.

**Documented particulars** · reader, portion, desk note → reader, portion. All other check inputs stay fixed.

**Revised reading** · The reader and portion remain known. The inventory cannot identify the scroll used that day.

Trace `scroll-number-initial` (complete) → `scroll-number-revised` (incomplete).

## Empty arm

**Does the loan record show the reported relic returned with the vessel?**

A receipt identifies the arm-shaped vessel. The contents traveled under another number. The register records departure for both but a return only for the vessel.

| Competing reading | Initially | After the change |
|---|---|---|
| The receipt documents the return of both. | rejected | selected |
| Only the vessel is accounted for. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | arm vessel | arm vessel | pass (unchanged) |
| Account | vessel receipt | vessel receipt, contents receipt | fail → pass |

**Why these senses matter**

- Object · [reliquary identity](../../tables/entries/relic-reliquary.md) — The inquiry starts with this container's return.
- Account · [relic transfer](../../tables/entries/relic-reliquary.md) — The objects have distinct transfer records.
- Context · [historical possession](../../tables/entries/object-provenance.md) — Possession of the vessel at a given time does not establish custody of everything it once held.

**Initial reading** · The returned container cannot stand in for a second receipt.

**Change one input** · An attached receipt documents the return of the numbered contents with the vessel.

**Documented particulars** · vessel receipt → vessel receipt, contents receipt. All other check inputs stay fixed.

**Revised reading** · The record now covers both returns. It does not resolve the attribution of the contents.

Trace `empty-arm-initial` (incomplete) → `empty-arm-revised` (complete).

## Paper bird

**Can the exhibit call this folded bird a sign of welcome?**

A visitor describes folding a paper bird at a community meal. The inventory identifies the bird. The visitor says nothing about the action's meaning.

| Competing reading | Initially | After the change |
|---|---|---|
| A welcome is documented for this object. | rejected | selected |
| The action is recorded without the proposed meaning. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | folded bird | folded bird | pass (unchanged) |
| Account | visitor, meal | visitor, meal, welcome account | fail → pass |

**Why these senses matter**

- Object · [artifact](../../tables/entries/material-object-artifact-tool-manufacturing-process.md) — The visitor's artifact needs to match the exhibited example.
- Account · [symbolic action](../../tables/entries/ritual-ceremony-observance-sacred-practice-symbolic-action.md) — A symbolic interpretation requires evidence linking the act to the intended meaning.
- Context · [veneration account](../../tables/entries/devotional-icon.md) — The source of a claim about use belongs in an exhibit label.

**Initial reading** · The bird and event match. The meaning has yet to be attributed.

**Change one input** · The same visitor later describes offering that bird to greet a new neighbor.

**Documented particulars** · visitor, meal → visitor, meal, welcome account. All other check inputs stay fixed.

**Revised reading** · The label can attribute the welcome to this participant. It cannot assign that meaning to every folded bird.

Trace `paper-bird-initial` (incomplete) → `paper-bird-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
