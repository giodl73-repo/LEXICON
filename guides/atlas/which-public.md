# Whose reception does the record show?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `which-public`

**For whom** · A literary historian moving from surviving traces to a claim about a readership.

List the audiences named by the claim, then the audiences who made the traces. Ask which activity each trace records. Distinguish selection, availability, reading and evaluation before naming a public.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Readers | Groups represented in the evidence | covers every item in | Groups in the claim | — |
| Act | Activity recorded | matches | Activity being claimed | — |

**Where to stop** · Coverage of groups does not imply agreement within them. Institutions, reviewers and speakers of a language should not be treated as a single readership.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## School classic

**Did the anthology make the poem a favorite among pupils?**

The poem appears on ten class lists. Pupils signed a register acknowledging receipt. A publisher calls it the pupils’ favorite.

| Competing reading | Initially | After the change |
|---|---|---|
| The records include direct evidence that pupils preferred the poem. | unresolved | selected |
| The records show receipt and selection only. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Readers | pupils | pupils | pass (unchanged) |
| Act | receipt | preference ranking | fail → pass |

**Why these senses matter**

- Readers · [curricular transmission](../../tables/entries/literary-canon.md) — The signatures tell us something about pupils beyond the teachers’ recommendation.
- Act · [literary evaluation](../../tables/entries/literary-criticism.md) — Preference requires an evaluative response.
- Context · [reception](../../tables/entries/creation-authorship-performance-interpretation-reception.md) — Reader preference is a reception question that a distribution record alone cannot answer.

**Initial reading** · Report assignment and receipt. Ask pupils to choose among the poems before using a preference claim.

**Change one input** · A pupil ballot comparing the anthology’s poems places this poem first among respondents.

**Activity recorded** · receipt → preference ranking. All other check inputs stay fixed.

**Revised reading** · Report first place among the respondents. The ballot cannot by itself show whether the anthology caused that preference.

Trace `school-classic-initial` (incomplete) → `school-classic-revised` (complete).

## Movement label

**Did writers on both sides of the bay adopt the movement’s name?**

An inland critic groups writers from both shores. Three eastern writers signed a manifesto using the name. No western signatures are in the file.

| Competing reading | Initially | After the change |
|---|---|---|
| The label was a shared self-description. | unresolved | selected |
| Writers on the western shore may have been included only by a later critic. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Readers | east | east, west | fail → pass |
| Act | self-description | self-description | pass (unchanged) |

**Why these senses matter**

- Readers · [retrospective grouping](../../tables/entries/literary-period-movement.md) — The critic’s grouping includes writers who did not sign the surviving copy.
- Act · [declared affiliation](../../tables/entries/literary-period-movement.md) — A signed declaration supplies the relevant kind of evidence.
- Context · [social group](../../tables/entries/person-individual-social-actor-group-community-society.md) — A critic’s grouping can have wider boundaries than a self-identified group.

**Initial reading** · Distinguish the eastern declaration from the later grouping. Look for a western declaration or correspondence.

**Change one input** · A western circular signed by two writers explicitly adopts the same name.

**Groups represented in the evidence** · east → east, west. All other check inputs stay fixed.

**Revised reading** · The name has documented adherents on both shores. Membership still needs to be established writer by writer.

Trace `movement-label-initial` (incomplete) → `movement-label-revised` (complete).

## Heritage reader

**Did the new translation reach younger readers in the home-language group?**

Booksellers list the translation and a reading club logged discussions in the language. Its age register was lost. Organizers describe a revival among younger readers.

| Competing reading | Initially | After the change |
|---|---|---|
| The translation is entering the younger group’s reading life. | unresolved | selected |
| The discussions may have involved established older readers alone. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Readers | **unknown** | younger home-language readers | unresolved → pass |
| Act | discussion of the translation | discussion of the translation | pass (unchanged) |

**Why these senses matter**

- Readers · [receiving readership](../../tables/entries/literary-translation-reception.md) — The audience needs age and language evidence together.
- Act · [reception evidence](../../tables/entries/literary-translation-reception.md) — A club discussion is a stronger trace of use than stock on a shelf.
- Context · [intergenerational transmission](../../tables/entries/language-vitality.md) — Cross-age attendance at one event cannot establish acquisition in the next generation.

**Initial reading** · Document the club response. Seek an age breakdown before extending it to the younger group.

**Change one input** · An anonymized club tally records both groups discussing passages in the translation.

**Groups represented in the evidence** · **unknown** → younger home-language readers, older readers. All other check inputs stay fixed.

**Revised reading** · The tally supports some younger readership in this club. It does not measure transmission to the next generation across households.

Trace `heritage-reader-initial` (incomplete) → `heritage-reader-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
