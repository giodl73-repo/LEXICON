# Whose convention explains a place in this procession?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-procession`

**For whom** · A local historian preparing an exhibit about a public celebration.

Name the group whose practice or authority is at issue. Identify the rule or testimony that links a visible sign to a role. Check that the source applies to this occasion.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Group | Group supplying the evidence | matches | Group named in the interpretation | — |
| Key | Links documented for the occasion | includes | Link required | — |

**Where to stop** · A visible pattern can fit a convention without proving that all participants accepted it. Disagreement and overlapping memberships can persist.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the blank banner represent mourning for this neighborhood?](#empty-banner)
- [Is there evidence beyond the front seat that the mayor directs the festival program?](#mayor-seat)

## Striped cord

**Does the striped cord identify a timekeeper in the harbor walk?**

A photograph shows one striped cord. The harbor organizers identify timekeepers by that cord in a note for this year's walk. A visiting club uses similar cords at its own event.

| Competing reading | Initially | After the change |
|---|---|---|
| The local role reading has support. | selected | rejected |
| The note concerns another group's practice. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Group | harbor organizers | harbor organizers | pass → fail |
| Key | cord key, walk date | cord key | pass (unchanged) |

**Why these senses matter**

- Group · [dress community](../../tables/entries/ceremonial-dress.md) — The sign must be interpreted within the event that used it.
- Key · [dress testimony](../../tables/entries/ceremonial-dress.md) — The key connects the visible sign to a duty.
- Context · [custom](../../tables/entries/norm-convention-custom-practice-tradition.md) — A customary sign can carry a different meaning in another group.

**Initial reading** · The organizers' dated key supports a timekeeper reading for this walk.

**Change one input** · A corrected credit assigns the note and its key to the visiting club's own procession.

**Group supplying the evidence** · harbor organizers → visiting club. All other check inputs stay fixed.

**Revised reading** · The key may explain the visitors' practice. The local role now needs its own source.

Trace `striped-cord-initial` (complete) → `striped-cord-revised` (incomplete).

## Blue drum

**Does leading the anniversary parade mark seniority this year?**

The anniversary committee places the blue drum first. The program lists the order and says nothing about seniority. A local explanation requires a current precedence rule.

| Competing reading | Initially | After the change |
|---|---|---|
| The lead position expresses seniority. | rejected | selected |
| The running order alone leaves its meaning open. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Group | anniversary committee | anniversary committee | pass (unchanged) |
| Key | program | seniority rule | fail → pass |

**Why these senses matter**

- Group · [organizing group](../../tables/entries/processional-precedence.md) — The order belongs to this anniversary.
- Key · [order rule](../../tables/entries/processional-precedence.md) — The parade sequence can also arise from rotation.
- Context · [commemorating group](../../tables/entries/collective-memory.md) — A commemorating group selects how the event represents its members.

**Initial reading** · The program establishes who leads. The meaning is still open.

**Change one input** · A dated committee minute assigns first place to the oldest association and identifies the blue drum as its emblem.

**Links documented for the occasion** · program → program, seniority rule. All other check inputs stay fixed.

**Revised reading** · The minute supports the seniority reading on this occasion. A later parade may use another rule.

Trace `blue-drum-initial` (incomplete) → `blue-drum-revised` (complete).

## Empty banner

**Does the blank banner represent mourning for this neighborhood?**

A tour guide calls it mourning. The custom is attributed to the riverside neighborhood. The file includes a riverside association's statement about the march but no explanation of the banner.

| Competing reading | Initially | After the change |
|---|---|---|
| The association has documented a mourning practice. | rejected | selected |
| The interpretation still needs a local explanation. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Group | riverside association | riverside association | pass (unchanged) |
| Key | march statement | banner explanation | fail → pass |

**Why these senses matter**

- Group · [commemorating group](../../tables/entries/collective-memory.md) — The statement needs to come from the group doing the remembering.
- Key · [cultural practice](../../tables/entries/culture-subculture-heritage-tradition-cultural-practice.md) — Participation alone cannot establish what the blank surface meant.
- Context · [dress testimony](../../tables/entries/ceremonial-dress.md) — An attributed explanation connects a visible detail to its use.

**Initial reading** · The association confirms the event, leaving the banner's meaning open.

**Change one input** · Its illustrated account describes carrying an unlettered banner for neighbors lost that winter.

**Links documented for the occasion** · march statement → march statement, banner explanation. All other check inputs stay fixed.

**Revised reading** · Attribute this reading to the association and the named winter. Other participants may describe it differently.

Trace `empty-banner-initial` (incomplete) → `empty-banner-revised` (complete).

## Mayor seat

**Is there evidence beyond the front seat that the mayor directs the festival program?**

The printed order belongs to the city program. A signed resolution gives direction of that program to the mayor. A seating plan also shows the mayor in front.

| Competing reading | Initially | After the change |
|---|---|---|
| There is a separate record of the mayor's authority. | selected | rejected |
| The claim rests only on ceremonial placement. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Group | city program | city program | pass (unchanged) |
| Key | resolution, seating | resolution | pass → fail |

**Why these senses matter**

- Group · [public program](../../tables/entries/public-policy-program-service-regulation-implementation.md) — The record must concern the program being administered.
- Key · [political authority](../../tables/entries/political-power-authority-legitimacy-influence-coercion.md) — A mandate can allocate authority independently of public rank.
- Context · [order rule](../../tables/entries/processional-precedence.md) — Precedence at a ceremony does not itself confer authority.

**Initial reading** · The resolution supports the claim. The seat alone would say little.

**Change one input** · The apparent resolution is identified as an unsigned seating proposal, leaving only the order of seats.

**Links documented for the occasion** · resolution, seating → seating. All other check inputs stay fixed.

**Revised reading** · The mayor still sits in front. The program's direction remains unverified.

Trace `mayor-seat-initial` (complete) → `mayor-seat-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
