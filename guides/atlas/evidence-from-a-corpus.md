# Can the corpus display support the usage claim?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `evidence-from-a-corpus`

**For whom** · An editor evaluating a usage note built from a text collection.

Restate the claim as a query and identify the population of texts. Match the unit of retrieval to the claim. Check the contextual and comparative information needed to interpret the output before citing a pattern.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Query | Search or sample used | matches | Search or sample required | — |
| Report | Information visible in the report | covers every item in | Information needed to interpret it | — |

**Where to stop** · A finding is conditional on the corpus, query and analysis. A sample frequency supplies no rule about how everyone should speak or write.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Letters or news

**Is harbor more frequent per token in letters than in news?**

The search returns 30 matches in a million letter tokens and 40 in two million news tokens. The brief requires the exact spelling harbor and both denominators.

| Competing reading | Initially | After the change |
|---|---|---|
| The reported comparison supports the claim about harbor. | selected | rejected |
| The search may include other spellings. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Query | exact harbor | exact harbor | pass → fail |
| Report | letter size, news size, counts | letter size, news size, counts | pass (unchanged) |

**Why these senses matter**

- Query · [query unit](../../tables/entries/corpus-frequency.md) — The claim concerns one spelling.
- Report · [frequency normalization](../../tables/entries/corpus-frequency.md) — The rates are 30 and 20 per million.
- Context · [genre](../../tables/entries/register-style-genre-variety-idiolect.md) — Letters and news are the two genres being compared.

**Initial reading** · The reported rate for the exact spelling is higher in letters on this output.

**Change one input** · The saved query shows automatic inclusion of harbour in both samples.

**Search or sample used** · exact harbor → harbor and harbour. All other check inputs stay fixed.

**Revised reading** · The rates describe a broader query. Separate the two spellings before repeating the claim.

Trace `letters-or-news-initial` (complete) → `letters-or-news-revised` (incomplete).

## Bank window

**Can this line be coded as referring to a riverbank?**

The codebook requires the matched word bank, a waterway cue and the passage location. The displayed line ends at bank and includes a location only.

| Competing reading | Initially | After the change |
|---|---|---|
| The occurrence can be assigned the river sense. | rejected | selected |
| The cropped view leaves the sense open. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Query | bank | bank | pass (unchanged) |
| Report | location | location, waterway cue | fail → pass |

**Why these senses matter**

- Query · [concordance node](../../tables/entries/concordance.md) — The target token is correctly retrieved.
- Report · [expanded passage](../../tables/entries/concordance.md) — The short context supplies no cue for the required sense.
- Context · [sense coexistence](../../tables/entries/semantic-change.md) — Several senses can coexist in the same collection.

**Initial reading** · Leave the token unclassified under this codebook.

**Change one input** · Expanding the passage reveals the river eroding the bank at the recorded location.

**Information visible in the report** · location → location, waterway cue. All other check inputs stay fixed.

**Revised reading** · Classify this occurrence as a riverbank. The frequency of that sense requires more lines.

Trace `bank-window-initial` (incomplete) → `bank-window-revised` (complete).

## Heavy rain

**Can the editor call heavy a distinctive modifier of rain from this table?**

The analysis asks for adjective modifiers of rain. The report includes joint and marginal counts and a comparison score but retrieves every neighbor within five words.

| Competing reading | Initially | After the change |
|---|---|---|
| The table supports a modifier-specific association. | rejected | rejected |
| The table describes proximity alone. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Query | five word window | modifier relation | fail (unchanged) |
| Report | joint count, marginals, score | joint count, marginals, score | pass → fail |

**Why these senses matter**

- Query · [cooccurrence span](../../tables/entries/collocation.md) — A nearby word need not modify the target.
- Report · [association baseline](../../tables/entries/collocation.md) — The report gives a basis for interpreting association within its search.
- Context · [phrase](../../tables/entries/lexeme-word-phrase-clause-sentence-utterance.md) — The proposed claim is about a relation inside a phrase.

**Initial reading** · Limit the claim to neighbors under the window definition.

**Change one input** · An export loses the marginal counts and score while retaining the neighbor count.

**Information visible in the report** · joint count, marginals, score → joint count. All other check inputs stay fixed.

**Revised reading** · The export now supports only a raw proximity count. Rebuild the modifier query and its comparison before ranking partners.

Trace `heavy-rain-initial` (incomplete) → `heavy-rain-revised` (incomplete).

## Informal rate

**Can the display support a comparison of an expression in casual and formal talk?**

The brief requires comparable speech samples measured in occurrences per thousand words. The chart includes both normalized rates but compares casual speech with formal letters.

| Competing reading | Initially | After the change |
|---|---|---|
| The difference compares spoken registers. | rejected | selected |
| The comparison mixes medium and register. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Query | casual speech and formal letters | casual and formal speech | fail → pass |
| Report | rates, common unit | rates, common unit | pass (unchanged) |

**Why these senses matter**

- Query · [register](../../tables/entries/register-style-genre-variety-idiolect.md) — The intended difference concerns register within speech.
- Report · [quantitative measurement route](../../tables/entries/number-numeral-quantity-magnitude-measurement.md) — The quantities share an exposure unit.
- Context · [corpus composition](../../tables/entries/corpus-frequency.md) — The sampling frame determines which usage contrast the rates describe.

**Initial reading** · The common unit does not isolate a spoken-register difference.

**Change one input** · The curator switches to a matched speech collection and supplies its normalized rates.

**Search or sample used** · casual speech and formal letters → casual and formal speech. All other check inputs stay fixed.

**Revised reading** · The display now supports a comparison within speech. Check speakers and topics before explaining the difference.

Trace `informal-rate-initial` (incomplete) → `informal-rate-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
