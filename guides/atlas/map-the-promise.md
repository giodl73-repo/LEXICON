# Who can expect what performance on this record?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `map-the-promise`

**For whom** · A facilitator reading the terms of an invented exchange.

Write the particular performance and the person claiming it. Match the person to the relevant promise, right or succession rule. Test for the recorded act that makes this claim available now.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Person | Capacity shown in the record | matches | Capacity needed for this claim | — |
| Act | Steps documented for the exchange | includes | Step required for this reading | — |

**Where to stop** · These checks assume the supplied exchange rules. Capacity, defenses and competing claims require separate treatment.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Tent reply

**Was a tent booked under the society's message rule?**

The society offers a blue tent. Only an unchanged acceptance by the named group completes a booking. That group replies asking for a larger tent.

| Competing reading | Initially | After the change |
|---|---|---|
| The group booked the blue tent. | rejected | selected |
| The reply opens another negotiation. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Person | named group | named group | pass (unchanged) |
| Act | request for larger tent | unchanged acceptance | fail → pass |

**Why these senses matter**

- Person · [manifested assent](../../tables/entries/contract-formation.md) — The reply comes from the intended recipient.
- Act · [proposed bargain](../../tables/entries/contract-formation.md) — The reply addresses different terms.
- Context · [hohfeld power](../../tables/entries/hohfeldian-incidents-claim-liberty-power-immunity.md) — The named recipient can complete the deal by the specified act.

**Initial reading** · Leave the booking open. The larger tent remains a proposal.

**Change one input** · The complete thread shows an earlier unconditional acceptance of blue followed by a separate inquiry.

**Steps documented for the exchange** · request for larger tent → unchanged acceptance. All other check inputs stay fixed.

**Revised reading** · Record the original booking. Whether the parties later changed it remains open.

Trace `tent-reply-initial` (incomplete) → `tent-reply-revised` (complete).

## Open gallery

**Is the gallery owed an extra rehearsal by the studio?**

The studio promised the gallery an extra session if the hall released a room. The diary records a release and a request by the gallery.

| Competing reading | Initially | After the change |
|---|---|---|
| The gallery may call for the extra session. | selected | rejected |
| The studio may only have had to inquire about vacancies. | rejected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Person | gallery beneficiary | gallery beneficiary | pass (unchanged) |
| Act | room released | room released | pass → fail |

**Why these senses matter**

- Person · [dependent duty](../../tables/entries/contractual-condition.md) — The extra session was promised to this gallery.
- Act · [event satisfaction](../../tables/entries/contractual-condition.md) — The diary supplies the triggering event.
- Context · [deontic obligation](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — The studio owes performance when the agreed condition holds.

**Initial reading** · Treat the extra session as due under this agreement.

**Change one input** · The hall corrects the diary. It received a request and kept the room.

**Steps documented for the exchange** · room released → release requested. All other check inputs stay fixed.

**Revised reading** · The extra session has yet to become due. Check the inquiry promise separately.

Trace `open-gallery-initial` (complete) → `open-gallery-revised` (incomplete).

## Poster van

**Can the van operator collect the poster fee?**

The workshop rule pays only a named recipient of an assigned fee after registration. The van operator holds a delivery delegation. The registration page is unavailable.

| Competing reading | Initially | After the change |
|---|---|---|
| The operator may collect the poster fee. | rejected | unresolved |
| The operator has been asked to carry posters. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Person | delivery delegate | recipient of fee right | fail → pass |
| Act | **unknown** | fee transfer registered | unresolved (unchanged) |

**Why these senses matter**

- Person · [recipient of right](../../tables/entries/assignment-delegation.md) — A delivery role alone gives no payment entitlement in this file.
- Act · [assigned entitlement](../../tables/entries/assignment-delegation.md) — The register controls recognition of this transfer.
- Context · [hohfeld claim](../../tables/entries/hohfeldian-incidents-claim-liberty-power-immunity.md) — A claim to payment would place another party under a corresponding duty.

**Initial reading** · The delivery instruction supports carrying the posters. It leaves collection unsupported.

**Change one input** · A separate signed paper assigns the fee to the operator as well.

**Capacity shown in the record** · delivery delegate → recipient of fee right. All other check inputs stay fixed.

**Revised reading** · The paper establishes the intended payee. Verify registration before authorizing collection.

Trace `poster-van-initial` (incomplete) → `poster-van-revised` (incomplete).

## Costume chest

**Can the niece claim the chest through the costume club's succession rule?**

The fictional club passes custody to a recorded relative on a succession vote. The niece is listed in the family register and the vote book records her selection.

| Competing reading | Initially | After the change |
|---|---|---|
| The niece can claim club custody. | selected | rejected |
| The register might document family ties alone. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Person | recorded relative | recorded relative | pass (unchanged) |
| Act | succession vote | succession vote | pass → fail |

**Why these senses matter**

- Person · [kinship](../../tables/entries/descent-kinship-pedigree-genealogy.md) — Kinship meets the club's eligibility requirement.
- Act · [succession](../../tables/entries/inheritance-transmission-succession-bequest.md) — The vote selects the person who takes over the role.
- Context · [recipient of right](../../tables/entries/assignment-delegation.md) — The recipient of a right can differ from the person transporting the chest.

**Initial reading** · Recognize the new custodian under the charter. Ownership remains with the club.

**Change one input** · The minutes show a nomination awaiting a vote.

**Steps documented for the exchange** · succession vote → nomination. All other check inputs stay fixed.

**Revised reading** · Family eligibility remains intact. The change of custodian is pending.

Trace `costume-chest-initial` (complete) → `costume-chest-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
