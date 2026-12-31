# Lexicon collection program

> [Collection Wave 5](LEXICON-COLLECTION-WAVE-5-RESULT.md) reaches
> 1,000 concepts, 250 recipes and 1,000 cases for internal use.
> The [execution review](LEXICON-COLLECTION-WAVE-5-ROLES-REVIEW.md),
> [sense register](LEXICON-COLLECTION-WAVE-5-SENSES.tsv) and
> [lookup study](../../../fixtures/lexicon-destination/README.md) show
> what the collection can do and where it falls short. Earlier milestones
> remain available for [Wave 4](LEXICON-COLLECTION-WAVE-4-RESULT.md),
> [Wave 3](LEXICON-COLLECTION-WAVE-3-RESULT.md),
> [Wave 2](LEXICON-COLLECTION-WAVE-2-RESULT.md) and
> [Wave 1](LEXICON-COLLECTION-WAVE-1-RESULT.md).
> The original planning text and its baseline figures follow.

Proposed destination: **1,000 canonical concept entries, 250 reusable recipes,
and 1,000 worked cases**. A concept entry is a canonical Factor Table, which
can own multiple senses. A recipe is a reusable composition with declared
inputs and checks. A case binds concepts and recipes to a bounded question,
evidence, and competing interpretations. Engine traces are supporting evidence
and do not count toward the collection totals.

The counts express editorial ambition. At the destination, the case-to-recipe
ratio gives room for worked examples, transfers across subjects, and failures
or boundaries. Cases can invoke several recipes. Recipes can remain embedded
in Factor Guides while their identity and reuse are being established.

## Dewey baseline and proposed destination

The companion TSV maps every canonical entry in the generated catalog at
commit 59e6274 to one provisional primary Dewey division. The method chooses
the subject that best owns the entry's governing question. It counts entries,
not senses, and uses one home for count reconciliation. Cross-disciplinary
coverage should also be captured by secondary subject links and case usage,
outside these primary totals. The assignments were made entry by entry and
have not received independent Dewey review.

| Range | Current | Target | Add | Expansion priorities |
|---|---:|---:|---:|---|
| 000 General works and computing | 16 | 100 | 84 | Information retrieval, documentation, archives, software and data |
| 100 Philosophy and psychology | 26 | 120 | 94 | Explanation, practical reasoning, ethics, perception, cognition |
| 200 Religion | 1 | 55 | 54 | Belief and practice, authority, interpretation, sacred space, comparative traditions |
| 300 Social sciences | 26 | 160 | 134 | Institutions, demography, law, economics, education, public administration |
| 400 Language | 11 | 70 | 59 | Multilingualism, language change, signed languages, pragmatics, interpretation |
| 500 Natural sciences and mathematics | 32 | 140 | 108 | Earth systems, ecology, experimental inference, astronomy, mathematics |
| 600 Technology and applied sciences | 17 | 155 | 138 | Infrastructure, agriculture, materials, logistics, energy, care, engineering |
| 700 Arts and recreation | 3 | 85 | 82 | Design, architecture, visual arts, music, performance, games |
| 800 Literature | 0 | 55 | 55 | Narrator and focalization, literary form, criticism, textual transmission |
| 900 History and geography | 1 | 60 | 59 | Periodization, historical evidence, spatial scale, boundary change, historical comparison |
| **Total** | **133** | **1,000** | **867** | |

Zero in 800 means no primary placement in this first pass. Neighboring
entries already discuss narrative, tone, genre, and interpretation. Distinct
expansion questions include who narrates a work versus whose perspective
controls access to events, and how textual variants affect an interpretation.
Likewise, 200 and 900 should grow through recurring comparative questions
rather than lists of religions, places, or events.

## Waves

Figures are cumulative destination counts. Recipe and case counts represent
credit under this plan. Existing guides can earn credit after they meet the
same criteria as new work.

| Wave | Collection outcome | Concepts | Recipes | Cases |
|---|---|---:|---:|---:|
| 0 | Classify the existing reference, inventory reusable reasoning in guides and views, and establish baseline trace fixtures | 133 | Inventory | Inventory |
| 1 | Open the thin ranges with historical reasoning, religion, literature, arts, and contrasting cases in stronger ranges | 275 | 30 | 100 |
| 2 | Build interconnected science, health, agriculture, technology, and infrastructure collections | 450 | 75 | 275 |
| 3 | Expand institutions, law, education, language, psychology, labor, and economic reasoning | 625 | 125 | 500 |
| 4 | Deepen arts, design, history, geography, and cross-cultural comparison, with reuse across subjects | 800 | 185 | 750 |
| 5 | Close priority division and recipe gaps, consolidate overlapping entries, and complete the collection | 1,000 | 250 | 1,000 |

Run waves in editorial batches. Each batch states its proposed additions by
Dewey division and the questions those entries make possible. Run DEWEY
stats and divisions on the baseline, project the proposed batch, then diff
the accepted snapshot. Keep a coverage matrix that shows which combinations
of sense, recipe, and case are missing even when a class has met its count.

## Admission and review

- Concept: a recurring governing question, a named canonical owner, declared
  boundaries with nearby entries, and evidence for its senses.
- Recipe: explicit inputs and outputs, applicable senses, join and scope
  conditions, unresolved and invalid states, and reuse in at least two
  materially different cases before standalone extraction.
- Case: a clear question, sourced or declared synthetic observations,
  plausible alternatives, and the evidence or constraints that distinguish
  them. Cases credit distinct reasoning or a meaningful transfer.
- Trace: pin reference, relation set, query, evidence, and engine versions
  when reporting a reproducible result. Reuse the existing query engine and
  record where a result needs editorial judgment or new relation evidence.
- Wave review: use the repository's .roles order for semantic reuse, reference
  ownership, source and mapping provenance, schema fixtures, and reader value.
  Carry forward earlier cases and verify that their bindings still resolve.

The initial Atlas slice remains the first batch of Wave 1. It calibrates the
authoring workflow and informs extraction while the larger coverage program
defines where the collection is going.

## Wave 1 commissioning and accounting

Wave 1 commissions **142 net concept additions**. The proposed class budget is
8 in 000, 8 in 100, 20 in 200, 12 in 300, 6 in 400, 8 in 500, 10 in 600,
24 in 700, 22 in 800, and 24 in 900. This puts 90 of the 142 additions in
the four sparsest classes. The other 52 supply reusable concepts and bridges.
Change the allocation when an actual coverage finding warrants it and record
the change in the batch projection.

Start the thin-range collections with reader jobs that can recur: compare
authority and practice across traditions (200), distinguish work, rendition,
and interpretation (700), distinguish narration from focalization (800), and
reconstruct a historical claim from incomplete evidence (900). For each
proposed concept name the lookup phrase, the reader question, the nearest
existing owner, and the companion cases that would use it. Route a named
instance to a case or view when its governing distinction already has an owner.

Maintain a ledger keyed by stable artifact identity. Credit one admitted
canonical entry, one reviewed reusable recipe identity, or one reviewed case
identity. A recipe must reuse its typed inputs and check logic in two materially
different case bindings and show a failed or out-of-scope binding. Credit a
case for a distinct question, evidence structure, or tested boundary. The
same case rendered for a new audience or rerun against new inputs retains
one identity. Count revisions, traces, and alternate Dewey placements outside
the collection totals. Record gross additions, merges, retirements, and net
change. An existing guide earns credit once if it meets the same criteria.
Until that inventory is complete, 30 recipes and 100 cases are gross cumulative
milestones with the net additions pending.

Treat the baseline as a candidate crosswalk from Lexicon entries to primary
Dewey classes and divisions using DEWEY's accepted codes. The edition-level
Dewey authority has not been established. Preserve alternate placements and
the reasoning for ambiguous cases in the review record. Audit a sample across
all occupied classes and inspect boundary entries that could materially change
a sparse class's totals before treating the baseline as endorsed. Reconcile
accepted and superseded assignments by entry identity.

At wave review report coverage and ownership, replayable examples of reuse
and failure, and the reader task each collection supports. Keep authored,
internally rehearsed, and externally observed outcomes visible. A class budget
can guide commissioning. Admission depends on the governing question, source
quality, and reuse evidence.

See the [collection program .roles review](LEXICON-COLLECTION-PROGRAM-ROLES-REVIEW.md).

The [Wave 1 concept commissioning register](LEXICON-COLLECTION-WAVE-1-CONCEPT-COMMISSIONS.md) gives all 142 proposed governing questions by Dewey class.
