# What exactly is the critic asking us to accept?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `specify-the-artistic-claim`

**For whom** · A reader comparing reviews, catalog claims and prize citations.

Identify what is being assessed, then match the critic's reasons to the kind of judgment being made. Try changing a historical fact while leaving the visible features alone. Notice which judgments need reconsideration.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Object | Subject of the evidence | matches | Subject under review | — |
| Grounds | Kinds of reason offered | includes | Reason needed for the claim | — |

**Where to stop** · Support for one dimension of a work can leave others undecided. The exercise examines whether a reason bears on a question, without ranking the work or resolving every dispute about value.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the prize notice give an artistic reason for recognizing the staging?](#audience-vote)

## Same black line

**Is there a reason to include this impression among pulls from the original block?**

The catalog admits impressions from the specified block. A reviewer describes a visual match between this sheet and an admitted pull. The print log is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The review supplies evidence of the required origin. | rejected | selected |
| It establishes likeness alone. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | sheet seventeen | sheet seventeen | pass (unchanged) |
| Grounds | visual comparison | documented block link | fail → pass |

**Why these senses matter**

- Object · [work identity rule](../../tables/entries/authenticity-and-appearance.md) — The review identifies the exact impression being considered.
- Grounds · [production history](../../tables/entries/authenticity-and-appearance.md) — The catalog's criterion concerns the history of the impression.
- Context · [authenticity claim](../../tables/entries/art-attribution.md) — Authenticity claims require a statement of what is being claimed as genuine.

**Initial reading** · The match leaves open the possibility of a second block.

**Change one input** · A dated workshop list identifies this sheet number among the impressions pulled from the named block.

**Kinds of reason offered** · visual comparison → visual comparison, documented block link. All other check inputs stay fixed.

**Revised reading** · The list supplies a relevant reason for inclusion. The aesthetic merits of the impression remain open.

Trace `same-black-line-initial` (incomplete) → `same-black-line-revised` (complete).

## First fold

**Does this review investigate priority across the entire workshop series?**

A review calls a fold the first of its kind in the series. The critic compares the maker's earlier work and every earlier item in the numbered workshop series.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison covers the stated series. | selected | rejected |
| It addresses a narrower range. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | fold in panel six | fold in panel six | pass (unchanged) |
| Grounds | personal history, complete series | complete series | pass → fail |

**Why these senses matter**

- Object · [novelty class](../../tables/entries/artistic-originality.md) — The same fold is under discussion in the comparisons.
- Grounds · [precedent search](../../tables/entries/artistic-originality.md) — The claim extends beyond the individual maker.
- Context · [creation](../../tables/entries/creation-authorship-performance-interpretation-reception.md) — Making a work and being first to use a device are distinct achievements.

**Initial reading** · The review has investigated the promised range. This says nothing about priority outside the series.

**Change one input** · The checklist is corrected. It includes only the panel maker's earlier contributions to a series with many contributors.

**Kinds of reason offered** · personal history, complete series → personal history. All other check inputs stay fixed.

**Revised reading** · The evidence addresses personal novelty. The series-wide priority claim still needs a broader comparison.

Trace `first-fold-initial` (complete) → `first-fold-revised` (incomplete).

## Busy corner

**Do the critics give opposing verdicts on the crowded corner?**

A review summary records opposite judgments of compositional success. The first reviewer writes about the crowded corner. The page reference for the second review is lost.

| Competing reading | Initially | After the change |
|---|---|---|
| The critics disagree about the corner. | unresolved | rejected |
| They are evaluating different parts of the work. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | **unknown** | crowded corner | unresolved → fail |
| Grounds | opposed verdicts | opposed verdicts | pass (unchanged) |

**Why these senses matter**

- Object · [taste object](../../tables/entries/aesthetic-disagreement.md) — The second critic's target has to be located.
- Grounds · [critical verdict](../../tables/entries/aesthetic-disagreement.md) — The summary records approval and rejection as assessments of success.
- Context · [disputed question](../../tables/entries/peer-disagreement.md) — A shared question matters before assessing the weight to give disagreement.

**Initial reading** · Two opposed verdicts need not be answers to the same question.

**Change one input** · The complete review locates the criticism in the central group. It says nothing about the corner.

**Subject of the evidence** · **unknown** → central group. All other check inputs stay fixed.

**Revised reading** · The conflict about the corner disappears. The two verdicts concern different areas.

Trace `busy-corner-initial` (incomplete) → `busy-corner-revised` (incomplete).

## Audience vote

**Does the prize notice give an artistic reason for recognizing the staging?**

The notice singles out the staging of the final scene. It reports audience applause and praises how the change of scale makes the final separation visible.

| Competing reading | Initially | After the change |
|---|---|---|
| The notice offers an argument about artistic merit. | selected | rejected |
| It reports audience reception alone. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | final staging | final staging | pass (unchanged) |
| Grounds | applause, formal effect | formal effect | pass → fail |

**Why these senses matter**

- Object · [aesthetic value](../../tables/entries/aesthetic-property-experience-judgment-taste-value.md) — Both the response and the description concern the same staging.
- Grounds · [reception](../../tables/entries/creation-authorship-performance-interpretation-reception.md) — The effect of the scale change supplies a reason readers can assess independently of the applause.
- Context · [critical reason](../../tables/entries/aesthetic-disagreement.md) — A critical reason invites examination of a feature and what it contributes.

**Initial reading** · The notice does more than record popularity. The formal claim could still be disputed.

**Change one input** · The publication corrects a splice. The discussion of scale came from the notice for another production.

**Kinds of reason offered** · applause, formal effect → applause. All other check inputs stay fixed.

**Revised reading** · Applause documents reception. This notice now supplies no reason of the requested kind.

Trace `audience-vote-initial` (complete) → `audience-vote-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
