# Lexicon Atlas

**Internal candidate contract · Collection Wave 4**

The public repository is `LEXICON`. The active product is Lexicon. A local
checkout can still be `repos/knowledge-systems/factorium`. The historical
Factorium and Formarium imports remain frozen.

## What to read

Open the [question index](../guides/atlas/INDEX.md). In
[Who enters the denominator?](../guides/atlas/who-is-counted.md) try a crossing,
a workshop, a timed application and a yard log. The same four checks have
different consequences in each setting. The [road trace](../guides/atlas/fixtures/road-safety-initial.lexicon-query)
shows exactly which group is missing. In the [revision](../guides/atlas/fixtures/road-safety-revised.lexicon-query)
the scope of the claim changes. Nobody collected more traffic data.

In the rendered `sim-79` companion, `atlas.html#road-safety` opens that case
directly. Compare readings, switch one input, inspect the unchanged checks,
and follow a sense to the owning Table. Download either query for replay.
The [coverage matrix](../guides/atlas/coverage.tsv) indexes the reverse trip.
A cell names the case and check or a contextual use. A dash means no use.

Select **New in Wave 4** for the 250 new cases. Open
`atlas.html?scope=4#inked-ridge` to [try a printmaking question](../guides/atlas/read-the-matrix.md).
A shared workshop number connects the sheet to a set of tools.
What connects a particular mark on the sheet to a ridge on that block?
Use the links beside the recipe to carry the checks to a stamp and a
stencil. Of the 60 new recipes, 15 offer two such transfers and 45
offer one. Each transfer binds two earlier concepts to the checks and
cites a sense from the new guide as context.

The Atlas accepts `?scope=transfer` for all 125 transfers, `?scope=transfer-4`
for the 75 new ones and `?scope=transfer-3` for the 50 earlier ones.
Combine a collection or topic with the result filter. For instance,
`atlas.html?scope=4&result=incomplete-incomplete` finds 32 cases in
which the change still leaves a failed or unresolved check.

In `coverage.html`, select a class or division and filter by collection,
role, sense or case. Each matching case counts once. **First case in Wave 3**
finds the 56 earlier concepts first used then. **Earlier, first test in Wave 4**
finds the 82 previously used for context alone. Every Table now supplies
at least one direct comparison. The **Senses** filter acts on individual
senses, so a Table can qualify under several roles. Expand the sense
count to find the wording in the Table. Selecting the name of a sense
opens its highlighted row. **Check** and **Note** take you to a case.
Every Table row with a use also links back to the cases that use it.
`coverage.html?set=promoted#concepts` opens the 82 directly.

The [sense register](../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-WAVE-4-SENSES.tsv)
lists exact case IDs in two columns per sense. The headline role is
`tested` when at least one check binds that sense, even when the check
fails or evidence is missing. A sense confined to explanations receives
`context`. A dash means no cases in that column. A sense with neither
use receives `unused`. These roles are derived from the guide records.

## Authority and identity

| Layer | Source of record | Owns |
|---|---|---|
| Concept and sense | [Reference v4](LEXICON-REFERENCE-INTERCHANGE.md) and canonical Markdown | Definitions, constraints and stable addresses |
| Recipe | `recipe` in one [Factor Guide](../guides/atlas/who-is-counted.json) | Input roles, allowed sense references, comparisons and a limit on their use |
| Case | An element of that guide's `cases` array | Question, observations, concrete bindings, rival readings, one change and editorial judgments |
| Trace | A generated `lexicon-composition-query-v2` instance | Selected facts, scope, frontier, check outcomes, projection and version pins |

The recipe and case are distinct records authored together. Each case has
one parent recipe in v1. Reuse shares the checks across cases. Long-lived
definitions stay in the reference. A contextual sense supplies a reason to
read a Table but adds no comparison or traversal. No case creates a new
canonical relation, Procedure Table or independent recipe registry.

A recipe ID and a case ID each have collection-wide uniqueness within their
kind. Check IDs are local to a recipe. IDs start with a lower-case letter,
then use lower-case letters or digits with single hyphens between groups.
Each case has one initial trace and one revised trace. The collection counts
the case once. The [ledger](../guides/atlas/ledger.json) records identities
and digests. It is generated alongside the reading copies.

## Authoring a guide

[collection.json](../guides/atlas/collection.json) uses `lexicon.atlas-collection.v1`.
Its sections order the guide IDs. Each ID names one adjacent JSON file.
The Wave 4 build expects exactly 185 guides and 750 cases. Unlisted guide files,
repeated questions and exact repeats of the observation text fail the build.
Editorial review also checks for disguised repetitions.

The payload uses `schema` equal to `lexicon.atlas-guide.v1`, `recipe` and
`cases`. The [evaluator](../tools/lexicon_atlas.js) rejects unknown fields in a
guide, its recipe, checks, case records, inputs, contexts, readings and change.
Prose is trimmed, nonempty single-line text without control characters, pipes,
grave accents or angle brackets. All observations in this version are synthetic.

1. Define a recipe with `id`, `title`, `reader`, `method`, `limit` and ordered
   `checks`. Each check has `id`, `operation`, `observed` and `criterion`
   prompts, plus a nonempty array of permitted `senses`. Use a `unit` only
   for numbers. Every permitted sense must appear in that role in a case.
2. Write each case with `id`, `question`, `observations`, `proposal`, `rival`,
   `inputs`, `judgment`, `revision` and `readings`. Optional `context` is an
   array of `sense` and `reason` pairs. An input for every check binds
   `sense`, `observed`, `criterion` and `reason`. A fully scoped reference is
   `sense:entry-id/sense-id`. A case cannot bind the same sense twice.
3. The `revision` names `check`, `field` (observed or criterion), `value`,
   `evidence` explaining the change and a new `judgment`. Exactly that check
   must change outcome. Both stages use the same recipe and senses.
4. In `readings`, `initial` and `revised` each assign dispositions to `proposal`
   and `rival`. Use `selected` for a supported choice, `retained-option` for
   a live alternative, `rejected` for a ruled-out reading, `unresolved` for a
   missing basis, and `not-applicable` when the question has changed. At most
   one can be selected at either stage. These are editorial judgments.
5. Demonstrate transfer with distinct bindings in materially different cases.
   Each guide must have at least one complete trace and one failed check.
   A changed name, a repeated illustration or an extra trace earns no credit.

### Input operations

| Operation | Observed | Criterion | Pass condition |
|---|---|---|---|
| `same` | label | label | Exact string match |
| `includes` | set | label | Member of observed set |
| `covers` | set | set | Every required member observed |
| `disjoint` | set | set | No common member |
| `at-least` | integer | integer | Observed ≥ criterion |
| `at-most` | integer | integer | Observed ≤ criterion |
| `before` | integer | integer | Observed < criterion |

A set is an array of distinct labels. A required set must be nonempty.
Numbers are nonnegative safe integers expressed in the check's unit.
`sharedObservation` optionally names the two checks in order for an interval.
Both must use the same observation and unit. The lower bound is inclusive,
the upper inclusive or exclusive. Empty and reversed intervals are invalid.

`null` is an explicit unknown. The other operand must still be valid.
Omitting a required binding, assigning a different type or using a sense
outside its allowed role is an error. No trace is credited for invalid input.
An unknown operand leaves an `unresolved` check, while a false comparison
produces `fail`. Both create a reason on the frontier and leave the trace
`incomplete`. A `complete` trace has passed the checks that were declared.
It cannot settle a question that requires an additional rule or observation.

## What the engine verifies

The local evaluator calculates comparisons over the authored inputs. It
emits the selected senses as seeds alongside the inference-rule factor.
The existing native checker verifies the bounded query and its declared
closure over `f3-inference-observation`, including its evidence view. The
policy follows one evaluative edge forward to depth one. It carries no
automatic inference about theology, literature, historical truth, causality
or fairness. Declared check rows and the choice of interpretation still
require inspection of the guide. The [negative fixtures](../guides/atlas/fixtures/invalid-bindings.json)
and [tests](../tests/lexicon_atlas.test.js) exercise both layers.

Hashes use SHA-256. The source and reading copy are UTF-8 byte hashes.
For structured data the evaluator hashes UTF-8 `JSON.stringify` in authoring
order. An evidence snapshot contains question, observations, alternatives,
bound inputs and context, plus the change text in the revision. The full
source hash also covers the editorial judgments. The query pins the reference
and relations as well as recipe, evidence, evaluator and engine. The engine
pin hashes a list of path and content-digest pairs for `Cargo.lock`,
`Cargo.toml` and the sorted Rust files below `src/`. The local replay receipt
also records the actual binary digest, Node version and platform. A replay
checks the query ID, state, byte digest and edge count returned by Rust.

## Build and verify

Use a recent Node with the built-in test runner, Rust with the lockfile,
PowerShell 7 and Pandoc. For the offline browser check, install the locked
dependencies in `browser/inspector` and its Playwright Chromium. DEWEY is a
separate project. Adjust the executable path to its local checkout. Keep
Git history for `e7a8b4d63681a88bc2624251b8eaf4664b1faed6` (Wave 1),
`2f09491ea9254ce6c4e5026c0371beca79450975` (Wave 2) and
`aea7f7fd8e8af52bbe62ce0c4e5deffd2c11e3e7` (Wave 3). The historical
`sim-76`, `sim-77` and `sim-78` builds and checks each use a temporary detached
checkout of the matching commit under `target/`. They leave the active
checkout in place. The Wave 4 check reconstructs each earlier query with
its original reference digest and verifies it against its archived ledger.

```powershell
cargo build --locked
node tools/build_lexicon_contracts.js --check
node tools/build_lexicon_atlas.js --check
node --test tests/lexicon_atlas.test.js
node tools/build_lexicon_collection_crosswalk.js --check
./tools/render_proof_set.ps1 -Edition sim-76
node tools/check_lexicon_collection_wave_1.js --dewey ../dewey-lexicon-audit/target/debug/dewey.exe
./tools/render_proof_set.ps1 -Edition sim-77
node tools/check_lexicon_collection_wave_2.js --dewey ../dewey-lexicon-audit/target/debug/dewey.exe
./tools/render_proof_set.ps1 -Edition sim-78
node tools/check_lexicon_collection_wave_3.js --dewey ../dewey-lexicon-audit/target/debug/dewey.exe
./tools/render_proof_set.ps1 -Edition sim-79
node tools/check_lexicon_collection_wave_4.js --dewey ../dewey-lexicon-audit/target/debug/dewey.exe
node tools/check_lexicon_atlas_browser.js
node tools/render_lexicon_atlas_reader.js --require-clean-source
```

The final command requires a clean checkout. It renders a 951-page Reader
supplement with linked contents, one sheet per recipe and one sheet per
worked case. It verifies source pins and case order before printing, checks
each page's bounds and local destinations, then writes the PDF with its
own manifest beside the site. The [page order](../tools/lexicon_atlas_usage.js)
also gives each Table in the reference its Reader pages. Test pages
are listed separately from context pages. The main reference proof uses the separate
`render_book_proof_pdf.ps1` and `check_book_proof_pdf.ps1` checks in the README.
With both proofs rendered, run `python tools/check_lexicon_atlas_books.py`
with Poppler on PATH. The current book renderer uses Python 3.9 or newer
and two print passes. The first locates each Table heading. The second
fills in the 32-page alphabetical index and checks the final page numbers.
The cross-book check verifies all 800 title links, their return routes and
Reader page numbers against the actual sheets and original case bindings.

The Atlas build always writes replay material under `target/lexicon-atlas/`
and calls `composition-query-check` on each trace. Set `LEXICON_BINARY` for
a different build of the native checker. Without `--check` the builders also
refresh their tracked projections. Eight representative native queries are
retained in `guides/atlas/fixtures/`. The site lives at `target/proof-set-sim-79/`.
Review custody and reader validation have their own gates. See the
[collection result](../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-WAVE-4-RESULT.md).
