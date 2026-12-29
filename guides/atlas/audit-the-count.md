# Which count belongs in the election result?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `audit-the-count`

**For whom** · An editor checking a result before publishing a comparison.

Name the unit the rule counts and identify the records needed to establish it. Verify scope before doing the arithmetic. Keep excluded marks, seats and other units visible in the reconciliation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit in the return | matches | Unit requested in the report | — |
| Support | Available records | covers every item in | Required records | — |

**Where to stop** · This checks the supplied counting convention. Evaluating representation or deciding a disputed ballot requires its own basis.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Smaller roll

**Did registered turnout rise even though fewer people voted?**

The first return lists 720 voters on a roll of 900. The second lists 680 voters. A chart gives 800 residents of voting age and the office has yet to supply the second roll.

| Competing reading | Initially | After the change |
|---|---|---|
| The published comparison already establishes an increase. | rejected | selected |
| The second base is still missing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | voters | voters | pass (unchanged) |
| Support | first roll | first roll, second roll | fail → pass |

**Why these senses matter**

- Unit · [turnout numerator](../../tables/entries/voter-turnout.md) — Both totals record people who voted in the specified round.
- Support · [registration base](../../tables/entries/voter-turnout.md) — The requested percentage uses the roll for each election.
- Context · [percentage point difference](../../tables/entries/comparative-quantity.md) — A difference in participation rates is expressed in percentage points.

**Initial reading** · The first rate is 80 percent. The population chart cannot supply the second registered rate.

**Change one input** · The office confirms 800 names on the second roll at the close of registration.

**Available records** · first roll → first roll, second roll. All other check inputs stay fixed.

**Revised reading** · Registered turnout rose to 85 percent, a gain of five percentage points. Forty fewer people voted.

Trace `smaller-roll-initial` (incomplete) → `smaller-roll-revised` (complete).

## Treasurer mark

**May the treasurer vote survive two selections for chair?**

The association accepts a paper with two chair marks and one clear treasurer mark. The printed rule excludes only the contest with excess marks. The clerk logs the paper as an indivisible unit.

| Competing reading | Initially | After the change |
|---|---|---|
| The clerk has applied the exclusion at the right level. | rejected | selected |
| The ledger discards a valid treasurer choice. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | whole paper | individual contest | fail → pass |
| Support | chair limit, chair marks, treasurer marks | chair limit, chair marks, treasurer marks | pass (unchanged) |

**Why these senses matter**

- Unit · [contest adjudication](../../tables/entries/ballot-validity.md) — The instruction operates on the separate contests.
- Support · [overvote](../../tables/entries/ballot-validity.md) — The count identifies which selection limit was exceeded.
- Context · [rule](../../tables/entries/policy-rule-constraint-decision-exception.md) — The association specifies a local consequence for the excess.

**Initial reading** · The clerk excluded too much. The treasurer mark remains eligible under this rule.

**Change one input** · A recount sheet separates the two contests and excludes only the chair marks.

**Unit in the return** · whole paper → individual contest. All other check inputs stay fixed.

**Revised reading** · The revised sheet preserves the treasurer choice and omits the chair selections as required.

Trace `treasurer-mark-initial` (incomplete) → `treasurer-mark-revised` (complete).

## Rotating council

**Does the harbor election fill all six positions at once?**

A council has six seats for the harbor ward. Its calendar names six incumbents and shows that three terms expire this spring. The election register totals all six standing positions.

| Competing reading | Initially | After the change |
|---|---|---|
| The sheet reports this spring's magnitude correctly. | rejected | selected |
| It includes seats with unexpired terms. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | all standing seats | seats up this spring | fail → pass |
| Support | term calendar, ward list | term calendar, ward list | pass (unchanged) |

**Why these senses matter**

- Unit · [joint seat count](../../tables/entries/district-magnitude.md) — Only seats in the current allocation count toward magnitude.
- Support · [staggered renewal](../../tables/entries/district-magnitude.md) — The calendar separates the two groups of terms.
- Context · [constituency](../../tables/entries/political-representation-constituency-mandate-delegation-election.md) — The harbor ward is the relevant constituency in both records.

**Initial reading** · The register counts the delegation. The calendar identifies three seats for this spring.

**Change one input** · The allocation sheet is corrected to list only the three expiring terms.

**Unit in the return** · all standing seats → seats up this spring. All other check inputs stay fixed.

**Revised reading** · Use three for the spring allocation. The full ward delegation still has six members.

Trace `rotating-council-initial` (incomplete) → `rotating-council-revised` (complete).

## Exactly five

**Can the list enter the regional allocation with 50 of 1,000 votes?**

The rule requires at least five percent of valid regional votes. The count lists 50 votes for Amber among 1,000. The source heading says regional, but the file lacks a validity breakdown.

| Competing reading | Initially | After the change |
|---|---|---|
| The count establishes that Amber qualifies. | unresolved | selected |
| The denominator still needs confirmation. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | regional tally | regional tally | pass (unchanged) |
| Support | regional total, Amber count | regional total, Amber count, validity statement | fail → pass |

**Why these senses matter**

- Unit · [threshold constituency](../../tables/entries/electoral-threshold.md) — The rule applies across the region.
- Support · [qualifying vote base](../../tables/entries/electoral-threshold.md) — A total of submitted ballots may include records outside the required pool.
- Context · [percentage](../../tables/entries/comparative-quantity.md) — Fifty divided by one thousand is exactly five percent.

**Initial reading** · Confirm that the published denominator counts the right votes before applying equality.

**Change one input** · The returning team certifies all 1,000 votes as valid, including the 50 for Amber.

**Available records** · regional total, Amber count → regional total, Amber count, validity statement. All other check inputs stay fixed.

**Revised reading** · Amber qualifies at equality. The allocation itself remains a separate calculation.

Trace `exactly-five-initial` (incomplete) → `exactly-five-revised` (complete).

## Club register

**Do the two chapter rolls establish forty distinct members?**

Two chapters each send twenty names. The federation counts unique people. A volunteer adds the rows. A cross-chapter identity key has yet to arrive.

| Competing reading | Initially | After the change |
|---|---|---|
| The sum gives the required membership count. | rejected | rejected |
| A shared member could contribute twice. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | chapter rows | distinct people | fail → pass |
| Support | north roll, south roll | north roll, south roll, matching key | fail (unchanged) |

**Why these senses matter**

- Unit · [set cardinality](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — The requested cardinality counts people once.
- Support · [set membership](../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) — The federation needs a way to tell whether a person belongs to both sets.
- Context · [registration base](../../tables/entries/voter-turnout.md) — A defensible electoral roll likewise needs a rule for which names belong to the base.

**Initial reading** · The total is forty chapter memberships. The distinct head count remains open.

**Change one input** · The volunteer switches the worksheet to count a union of people, leaving identity matching pending.

**Unit in the return** · chapter rows → distinct people. All other check inputs stay fixed.

**Revised reading** · The unit is correct. The size of the intersection still matters, so forty remains an upper bound.

Trace `club-register-initial` (incomplete) → `club-register-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
