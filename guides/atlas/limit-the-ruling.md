# How far does this religious classification reach?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `limit-the-ruling`

**For whom** · A comparative religion student interpreting a label, a text and a local exception.

Identify the source making the classification. Compare the type of judgment it makes with the claim attributed to it. Require a record that connects the judgment to this item or occasion.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Kind | Classification in the source | matches | Claim attributed to it | — |
| Scope | Limits recorded | covers every item in | Information needed to apply the description | — |

**Where to stop** · The exercise concerns the language of records. A religious authority or the relevant community addresses questions of practice. A ritual classification gives no medical assurance.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the costume waiver in the studio file cover the matinee?](#costume-waiver)

## Temporary state

**May the class label this passage an accusation of misconduct?**

A fictional source book describes a ritual condition in a named ceremony and period. A margin heading labels it a moral accusation. The passage itself assigns no fault.

| Competing reading | Initially | After the change |
|---|---|---|
| The source makes a moral accusation. | rejected | selected |
| The heading imports a different kind of judgment. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Kind | ritual condition | moral accusation | fail → pass |
| Scope | ceremony, period | ceremony, period | pass (unchanged) |

**Why these senses matter**

- Kind · [purity register](../../tables/entries/ritual-purity.md) — A temporary ritual condition can arise without an allegation.
- Scope · [purity context](../../tables/entries/ritual-purity.md) — The classification needs a bounded context.
- Context · [observance](../../tables/entries/ritual-ceremony-observance-sacred-practice-symbolic-action.md) — An observance can constrain what is done on a particular occasion.

**Initial reading** · The heading adds blame that the described passage does not supply.

**Change one input** · An omitted continuation explicitly accuses an official of deliberately breaking a duty during the ceremony.

**Classification in the source** · ritual condition → moral accusation. All other check inputs stay fixed.

**Revised reading** · The added accusation supports the heading for that passage. The condition alone still implies no fault.

Trace `temporary-state-initial` (incomplete) → `temporary-state-revised` (complete).

## Blue wrapper

**Does the wrapper file document the certifier's classification for this item?**

A teaching archive has a wrapper with a category mark. It has the exact product code but lacks the certifier's key for that series.

| Competing reading | Initially | After the change |
|---|---|---|
| The file supports the classification. | rejected | selected |
| The meaning of the mark remains unsettled. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Kind | certification category | certification category | pass (unchanged) |
| Scope | product code | product code, issuer key | fail → pass |

**Why these senses matter**

- Kind · [mark category](../../tables/entries/kosher-designation.md) — The question concerns a religious designation on a historic wrapper.
- Scope · [product match](../../tables/entries/kosher-designation.md) — The same-looking symbol can have another meaning under a different scheme.
- Context · [description target](../../tables/entries/metadata-scope.md) — The label must describe the version of the product on display.

**Initial reading** · The wrapper identifies an item. The mark still needs its own key.

**Change one input** · The archive adds the issuing body's key for the relevant year and product series.

**Limits recorded** · product code → product code, issuer key. All other check inputs stay fixed.

**Revised reading** · The code can now be described under that scheme. The file supplies no ingredient or safety ruling.

Trace `blue-wrapper-initial` (incomplete) → `blue-wrapper-revised` (complete).

## Journey letter

**Does the letter describe an exception for this year's travelers?**

A grant identifies the travelers by name and refers to the current journey. It describes relief for a particular occasion under a continuing rule.

| Competing reading | Initially | After the change |
|---|---|---|
| The catalog can describe a particular grant for this group. | selected | rejected |
| The documented grant covers another occasion. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Kind | particular grant | particular grant | pass (unchanged) |
| Scope | travelers, current journey | travelers, current journey | pass → fail |

**Why these senses matter**

- Kind · [dispensation effect](../../tables/entries/religious-dispensation.md) — The action is limited in scope.
- Scope · [dispensation extent](../../tables/entries/religious-dispensation.md) — A named group and a dated occasion are both needed.
- Context · [dispensation](../../tables/entries/vocation-rule-of-life.md) — Dispensation should be read with the terms attached to the commitment.

**Initial reading** · Both the people and the occasion match this year's catalog entry.

**Change one input** · A dated endorsement identifies the previous year's journey instead.

**Limits recorded** · travelers, current journey → travelers, prior journey. All other check inputs stay fixed.

**Revised reading** · The letter can document the earlier exception. It cannot supply one for the current occasion.

Trace `journey-letter-initial` (complete) → `journey-letter-revised` (incomplete).

## Costume waiver

**Does the costume waiver in the studio file cover the matinee?**

The signed entry names the cast and the Friday evening show. The stage rule requires a separate exception for each performance. The matinee has the same cast.

| Competing reading | Initially | After the change |
|---|---|---|
| The waiver covers the matinee. | rejected | selected |
| The exception is tied to the evening. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Kind | waiver | waiver | pass (unchanged) |
| Scope | cast, evening | cast, matinee | fail → pass |

**Why these senses matter**

- Kind · [deontic waiver](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — A waived obligation can be scoped to one occurrence.
- Scope · [exception](../../tables/entries/policy-rule-constraint-decision-exception.md) — A matching cast alone does not satisfy the event condition.
- Context · [dispensation extent](../../tables/entries/religious-dispensation.md) — An exception needs the particular occasion to which it belongs.

**Initial reading** · The evening waiver leaves the matinee outside the recorded scope.

**Change one input** · A signed addendum records a separate matinee exception for the same cast.

**Limits recorded** · cast, evening → cast, evening, matinee. All other check inputs stay fixed.

**Revised reading** · The named cast now has a documented matinee exception in this studio's record.

Trace `costume-waiver-initial` (incomplete) → `costume-waiver-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
