# Which cost belongs in this choice?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `what-would-it-cost`

**For whom** · A workshop planner comparing two feasible uses of limited resources.

Fix the next decision and its alternative. Express the relevant sacrifice in the same units as the ceiling. Check both the basis of the number and whether it stays inside the limit. When the question concerns a strict advantage, preserve ties separately.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Cost basis reported | matches | Cost basis required | — |
| Ceiling | Units counted | is at most | Highest acceptable count | units of sacrifice |

**Where to stop** · The ceiling is part of each exercise. Meeting it leaves feasibility, other benefits and the consequences for other people open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Maps for books

**Does Rui have the lower cost of binding a book?**

Lea forgoes three maps per book. Rui forgoes two. Output changes in whole map units in the exercise, so a strict advantage over three requires at most two.

| Competing reading | Initially | After the change |
|---|---|---|
| Rui has the comparative advantage in binding. | selected | rejected |
| The two producers may have equal costs. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | maps per book | maps per book | pass (unchanged) |
| Ceiling | 2 | 2 | pass → fail |

**Why these senses matter**

- Basis · [unit sacrifice](../../tables/entries/comparative-advantage.md) — The forgone product is measured in the same units for both people.
- Ceiling · [relative cost advantage](../../tables/entries/comparative-advantage.md) — Rui's sacrifice is below Lea's by one indivisible map.
- Context · [opportunity cost](../../tables/entries/cost-price-value-return.md) — Maps are the best available alternative for each binder in this exercise.

**Initial reading** · Rui has the lower opportunity cost for this output.

**Change one input** · A corrected folding trial puts Rui's sacrifice at three maps per book.

**Units counted** · 2 → 3. All other check inputs stay fixed.

**Revised reading** · The schedules now tie on opportunity cost. Productivity per hour still differs.

Trace `maps-for-books-initial` (complete) → `maps-for-books-revised` (incomplete).

## Returnable deposit

**Does holding the workshop cost at most 25 more than cancelling?**

The club paid 60, would recover 20 by cancelling and must pay 10 more to use the room. Its ceiling is 25. The comparison includes the foregone refund.

| Competing reading | Initially | After the change |
|---|---|---|
| Holding the event meets the ceiling. | rejected | selected |
| The extra outlay and foregone refund together exceed it. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | cost versus cancelling | cost versus cancelling | pass (unchanged) |
| Ceiling | 30 | 25 | fail → pass |

**Why these senses matter**

- Basis · [recoverable amount](../../tables/entries/sunk-cost.md) — Cancellation makes twenty units recoverable.
- Ceiling · [continuation comparison](../../tables/entries/sunk-cost.md) — The additional ten plus the sacrificed twenty gives thirty.
- Context · [alternative](../../tables/entries/choice-alternative-selection.md) — Cancellation is an available alternative with a stated value.

**Initial reading** · The relative cost exceeds the ceiling by five.

**Change one input** · The club discovers the refund deadline has passed. The full booking payment is irrecoverable and the room still costs ten more.

**Units counted** · 30 → 10. All other check inputs stay fixed.

**Revised reading** · The remaining incremental cost now fits the ceiling. Whether attendance makes the event worthwhile remains open.

Trace `returnable-deposit-initial` (incomplete) → `returnable-deposit-revised` (complete).

## Eleventh print

**Does the eleventh print meet a ceiling of five units of additional cost?**

The bill rises from 70 to 74 as output rises from ten to eleven. The analyst enters the average for the first ten, seven, in a column intended for the eleventh print.

| Competing reading | Initially | After the change |
|---|---|---|
| The entered amount is a qualifying cost for one extra print. | rejected | rejected |
| The entry uses the wrong basis and exceeds five. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | average of first ten | one additional print | fail (unchanged) |
| Ceiling | 7 | 5 | fail → pass |

**Why these senses matter**

- Basis · [output increment](../../tables/entries/marginal-cost.md) — The decision concerns a specific change of output.
- Ceiling · [total cost change](../../tables/entries/marginal-cost.md) — The number in the column is above the limit.
- Context · [production](../../tables/entries/market-competition-production-labor-capital-finance.md) — The charged amount must relate to a change in production.

**Initial reading** · The entry fails both checks. The bills themselves imply a four-unit increment.

**Change one input** · A clerk changes the number to four but leaves the column explicitly defined as the average of the first ten.

**Units counted** · 7 → 4. All other check inputs stay fixed.

**Revised reading** · The value passes the numerical test. Correct the inconsistent column definition before using the entry.

Trace `eleventh-print-initial` (incomplete) → `eleventh-print-revised` (incomplete).

## Switching shelter

**Can the club move meetings within its allowance for switching?**

The alternative hall has the same rent and offers a four-unit moving credit. Moving costs twelve units including the booking change. The cap on net switching cost is nine.

| Competing reading | Initially | After the change |
|---|---|---|
| The move fits the allowance. | selected | rejected |
| Moving costs may exceed the cap. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | net cost of moving | net cost of moving | pass (unchanged) |
| Ceiling | 8 | 9 | pass → fail |

**Why these senses matter**

- Basis · [trade-off](../../tables/entries/choice-alternative-selection.md) — The decision weighs the cost of changing halls against the available credit.
- Ceiling · [incentive](../../tables/entries/incentive-alignment-externality-moral-hazard-adverse-selection.md) — The four-unit incentive reduces the twelve-unit cost to eight.
- Context · [avoidable commitment](../../tables/entries/sunk-cost.md) — Only consequences that differ between the options enter this allowance.

**Initial reading** · The move fits under the stated cap.

**Change one input** · The organizer learns the moving credit applies only to a longer contract. The selected term receives no credit.

**Units counted** · 8 → 12. All other check inputs stay fixed.

**Revised reading** · The same move now exceeds the cap by three. The club can assess a different term separately.

Trace `switching-shelter-initial` (complete) → `switching-shelter-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
