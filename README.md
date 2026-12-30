# Lexicon

**Tables for the structure of things.**

[Read Lexicon](https://giodl73-repo.github.io/LEXICON/) ·
[Browse the catalog](tables/LEXICON-CATALOG.md) ·
[Explore 1,000 Atlas cases](guides/atlas/INDEX.md) ·
[Read the vision](VISION.md) ·
[Contribute](CONTRIBUTING.md)

[Inspect supplied interchange in Rust/WebAssembly](https://giodl73-repo.github.io/LEXICON/inspector/)
— an auxiliary preview for reference, relations and declared query text, with
original/canonical downloads. It checks grammar and declared source hashes;
Markdown, review assurance, semantic truth and book-release approval remain separate.

Lexicon is an encyclopedia of ways to decompose problems.

A dictionary helps you choose a meaning. A thesaurus helps you choose a word.
Lexicon helps you choose a structure: the relevant sense of a concept, the
factors that shape it, credible alternative decompositions, and the constraints
that determine when each alternative is useful.

It does not claim that every subject has one universal factorization. It makes
the choices and their consequences visible.

## A small example

Consider **environment**. The word can mean a deployment tier, an
organizational scope, a physical surrounding, or a set of operating conditions.
Treating those senses as interchangeable produces confused names, policies, and
boundaries.

A Lexicon entry first separates the senses. It then shows the factors relevant
to each one, compares possible organizing pivots, records failure signs, and
links every reusable concept to its own entry. The result is not one prescribed
model; it is a compact map of the legitimate structural choices.

See the [Environment example](tables/examples/environment.md) or the
[Security example](tables/examples/security.md).

## How to use it

1. **Look up a concept.** Start from the
   [website](https://giodl73-repo.github.io/LEXICON/) or
   [generated catalog](tables/LEXICON-CATALOG.md).
2. **Select the intended sense.** Similar words and overloaded headwords often
   hide materially different questions.
3. **Compare factorizations.** Inspect the proposed pivots, supporting factors,
   dependencies, constraints, and counterexamples.
4. **Follow the graph.** Reusable factors link to their owning entries rather
   than being redefined locally.
5. **Apply with a guide.** A [Factor Guide](guides/INDEX.md) narrows selected
   entries to a bounded problem without becoming a second authority.

6. **Change one input.** In [Lexicon Atlas](guides/atlas/INDEX.md), ask who
   is missing from a [crossing count](guides/atlas/who-is-counted.md#road-safety).
   Try the same checks on a workshop. Following more applicants can repair the
   count while leaving the causal question unanswered.

## What an entry contains

Each canonical entry uses a table-first form:

- a headword and short orientation;
- distinct senses with governing questions;
- competing factorizations and structural roles;
- decisive distinctions, constraints, and failure signs;
- specialized views for questions such as mapping, decision, transition,
  procedure, diagnosis, scale, and evidence;
- cross-references, provenance, limitations, and maturity.

Formula Tables use the same discipline for equations, preserving symbols,
units, dimensions, assumptions, validity boundaries, and the distinction among
definitions, identities, laws, empirical relations, estimators, and algorithms.

## One reference, two books

- **Lexicon** is the primary dictionary, thesaurus, and structured reference.
- **Lexicon Reader** is the explanatory companion for learning through worked
  questions.

Both books are projections of one canonical reference. Factor Guides are
bounded applications of that reference. Software supports construction,
validation, search, and publication; it is not the product itself.

The full contract is recorded in
[Two-Book Product Architecture](specs/TWO-BOOK-PRODUCT-ARCHITECTURE.md).

## Current state

[Collection Wave 5](context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-WAVE-5-RESULT.md)
reaches **1,000 canonical entries, 250 reusable recipes and 1,000 worked
cases** in the internal candidate `sim-82`. The reference distinguishes
5,181 senses, 5,754 factors and 100 specialized views. The Reader offers
400 short explanations. Each Atlas case compares two readings before
and after one change to synthetic evidence.

- [Can a desk be booked twice?](guides/atlas/test-both-directions.md#desk-roster)
  Start with the [concept](tables/entries/exactly-one-constraint.md),
  try the roster and apply the same tests to [a visitor register](guides/atlas/test-both-directions.md#visitor-register).
- [Explore the 200 additions](context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-WAVE-5-REGISTER.md)
  by question, owner and case. The [sense register](context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-WAVE-5-SENSES.tsv)
  shows which 1,916 of the 5,181 senses now supply a direct test. Every
  Table supplies at least one. The [provisional Dewey map](context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-WAVE-5-DEWEY.tsv)
  covers 68 divisions across all ten classes.
- [Build the Atlas](specs/LEXICON-ATLAS.md) and open
  `target/proof-set-sim-82/atlas.html`. Choose **New in Wave 5** for
  250 cases or **Wave 5 transfers** for 50 cases that test earlier concepts.
  The alphabetical index in the reference PDF points into both books.
- [Compare 400 real questions](fixtures/lexicon-destination/README.md).
  In simulated lookups the 300 development titles now have a direct answer
  first. On 100 fresh titles, five groups gave 3 direct answers, 20 partials
  and 77 misses, compared with 2, 18 and 80 in the preceding edition.
  No readers participated. The [follow-up list](fixtures/lexicon-destination/next-work.tsv)
  records a next step for every new question.

The website remains a separate published edition. The [release gates](context/waves/2026-11-01-interchange-inspector/GATE-OWNERSHIP.md)
remain open, including 56 inherited review mismatches among 1,111
declarations and three failing Rust tests. All 200 new admission hashes match.

The [discovery corpus](signals/discover/candidates/README.md) preserves 37
source drafts and 205 proposed senses admitted in August 2026. These are
historical records of earlier admissions. See the [roadmap](ROADMAP.md)
and [active wave](context/waves/2026-08-21-funded-domain-gap-roadmap/WAVE.md).

## Explore the work

| If you want to... | Start here |
|---|---|
| Read the published reference | [Lexicon website](https://giodl73-repo.github.io/LEXICON/) |
| Browse canonical entries and views | [Generated catalog](tables/LEXICON-CATALOG.md) |
| Understand the long-term idea | [Vision](VISION.md) |
| See how an entry is structured | [Factor Table format](specs/FACTOR-TABLE-ENTRY.md) |
| Understand links and composition | [Entry graph](specs/LEXICON-ENTRY-GRAPH.md) |
| Apply entries to bounded problems | [Factor Guides](guides/INDEX.md) |
| Review proposed additions | [Candidate entries](signals/discover/candidates/README.md) |
| Inspect provenance and research | [Research](docs/research/) |
| Follow delivery status | [Roadmap](ROADMAP.md) |

## Principles

- Separate senses before decomposing them.
- Preserve credible alternatives instead of forcing one universal structure.
- Keep factors distinct from the mechanisms used to implement them.
- Make scope, assumptions, uncertainty, and failure signs explicit.
- Keep canonical content, candidate analysis, local application, and reader
  evidence visibly separate.
- Let sources and domain authorities retain their own scope.
- Never allow generated plausibility to substitute for provenance and review.

## Contribute

Contributions are welcome at several levels. You can report a confusing lookup,
suggest a missing concept, correct an existing entry, or prepare a complete
candidate packet. You do not need to learn the full schema before sharing a
useful reader observation.

New concepts begin as noncanonical candidates. Canonical admission is a later,
evidence-gated decision; a thoughtful submission may be accepted as evidence,
routed to an existing owner, merged with another proposal, or retained as a
candidate without becoming canonical.

See [CONTRIBUTING.md](CONTRIBUTING.md) for submission routes, editorial
standards, templates, and review gates.

## Repository and formats

New machine-readable artifacts use `.lexicon` and `.lexicon-query`, with
`lexicon-*` identifiers. Frozen `.factorium` and `.formarium` files remain
readable historical imports but are not templates for new work.

The authoritative project map is [CONTEXT.md](CONTEXT.md). Contributors should
also read [AGENTS.md](AGENTS.md), [PRODUCT_PLAN.md](PRODUCT_PLAN.md), and the
[wave index](context/waves/PHASES.md).

The public repository is `LEXICON`, the active product is Lexicon, the local
checkout may still be `repos/knowledge-systems/factorium`, and the historical
Factorium and Formarium imports are frozen. See the
[identity guide](docs/IDENTITY-AND-CHECKOUT.md) and the
[Atlas prerequisites](specs/LEXICON-ATLAS.md) before validation.

```powershell
cargo build --locked
node tools\check_candidate_entries.js
node tools\check_lexicon_candidate_admissions.js
node tools\check_lexicon_domain_admissions.js
node tools\check_lexicon_roadmap_admissions.js
node tools\build_lexicon_contracts.js --check
node tools\build_lexicon_atlas.js --check
node --test tests\lexicon_atlas.test.js
node tools\build_lexicon_collection_crosswalk.js --check
.\tools\render_proof_set.ps1 -Edition sim-75
.\tools\render_proof_set.ps1 -Edition sim-76
node tools\check_lexicon_canonical.js
node tools\check_lexicon_roadmap_ordinary_language.js sim-75
node tools\analyze_lexicon_domain_gap_reader_round_2.js
node tools\check_lexicon_funded_roadmap_closeout.js
node tools\check_lexicon_roadmap_ordinary_language.js sim-76
node tools\check_lexicon_collection_wave_1.js
.\tools\render_proof_set.ps1 -Edition sim-77
node tools\check_lexicon_roadmap_ordinary_language.js sim-77
node tools\check_lexicon_collection_wave_2.js
.\tools\render_proof_set.ps1 -Edition sim-78
node tools\check_lexicon_roadmap_ordinary_language.js sim-78
node tools\check_lexicon_collection_wave_3.js
.\tools\render_proof_set.ps1 -Edition sim-79
node tools\check_lexicon_roadmap_ordinary_language.js sim-79
node tools\check_lexicon_collection_wave_4.js
.\tools\render_proof_set.ps1 -Edition sim-82
node tools\check_lexicon_roadmap_ordinary_language.js sim-82
node tools\check_lexicon_collection_wave_5.js
node --test tests\lexicon_reader.test.js tests\lexicon_search_shell.test.js
python -B -m unittest discover -s tests -p "test_lexicon*.py"
node tools\check_lexicon_atlas_browser.js
```

The two-pass print build uses Python 3.9 or newer and Poppler alongside
the browser. It checks the PDF metadata, embedded fonts, searchable text,
source binding, page layout and index against the clean proof.

```powershell
.\tools\render_book_proof_pdf.ps1 -Edition sim-82 -RequireCleanSource
.\tools\check_book_proof_pdf.ps1 -Edition sim-82 -RequireCleanSource
node tools\render_lexicon_atlas_reader.js --require-clean-source
python tools\check_lexicon_atlas_books.py
```

## Origins

The repository began as **FACTOR**, a hardware-neutral investigation of
factor-preserving semantic encoding. Its strongest synthetic result was narrow:
factored representations generalized across unseen combinations while
whole-symbol controls failed, but ordinary packed and structured factor
representations matched the specialized encoding.

That work established useful evidence discipline, not proof of Lexicon or of a
universal factorization. The retained experiments and packets remain founding
evidence; the enduring product is the reference work.

## License

Lexicon uses split licensing:

- **Books and other original content:** [CC BY-NC 4.0](LICENSE-CONTENT.md),
  copyright 2026 Gio Della-Libera. Sharing and adaptation are welcome for
  noncommercial purposes with attribution. Commercial use requires separate
  written permission.
- **Software:** [MIT](LICENSE), copyright 2026 Lexicon contributors.

Versions previously distributed under the MIT License remain available under
that license; this change governs content distributed from this version
forward.

## Checkout identity

Public repository **LEXICON**, product **Lexicon**, historical local checkout
`repos/knowledge-systems/factorium`, and frozen **Formarium** / **Factorium**
imports are distinct surfaces. Do not infer active schema, command, publication,
or customer-preview targets from the local folder name. Read the
[identity boundary](docs/IDENTITY-AND-CHECKOUT.md) and
[doctrine index](.pitfall/PITFALL.md) before onboarding or portfolio handoff.
