# Lexicon Atlas plan and .roles review

> [Collection Wave 1 is delivered](LEXICON-COLLECTION-WAVE-1-RESULT.md) for internal use.
> The [execution review](LEXICON-COLLECTION-WAVE-1-ROLES-REVIEW.md) covers
> 275 entries, 30 recipes and 100 cases. The original planning text follows.

Status: proposed. The review applies the repository's .roles lenses to the design. Implementation and reader validation are pending.

## Reader experience

A reader brings a question with competing explanations, examines which observations and assumptions support each, and leaves with a comparison someone else can audit. Publish worked questions through Lexicon Reader as Factor Guides. Use the workbench and existing composition engine to expose their reasoning and evidence.

## Model

| Responsibility | Owns | Pilot representation |
|---|---|---|
| Recipe | Reusable input roles, sense constraints, join conditions and checks | Explicit reasoning section within a Factor Guide, using existing query constructs where supported |
| Case | A bounded question, observations, assumptions, alternatives, and bindings to canonical senses or views | Factor Guide |
| Trace | Query execution, versions, traversed relations, open checks, exclusions, and result | Existing composition trace, presented as a reader-facing comparison |

Concept and sense identities stay with the reference. Case links carry the local reason a sense matters. Generate concept-to-case backlinks from those references. A case can yield several traces as inputs or assumptions change. An independently versioned recipe, if introduced, can serve many cases.

The trace is the denormalized view. It gathers the selected concepts, evidence, and checks into one inspectable result. A retained trace must identify the exact reference, relation set, query, engine, and evidence versions used.

## Size estimate

The pilot is three cases and one candidate reusable recipe. The two cases
below test transfer. The third tests where the recipe stops applying.

| Pilot case | Question | Recipe test |
|---|---|---|
| Road safety | What does a low crash count tell us if some people avoid the road? | Bind exposure, observed outcomes, and the population of interest. |
| Program effectiveness | What do favorable outcomes among participants tell us when enrollment is selective? | Reuse the checks for who was observed and how the group was selected. Add a case-specific comparison for any causal claim. |
| Rule fairness | Can two readers agree on the observations and disagree about whether the rule is fair? | Test the recipe's limit. Selection checks can improve the evidence while leaving the choice of fairness criterion open. |

Estimate a first Atlas collection of 6–8 cases and 2–3 reusable recipes,
including the pilot. Give each extracted recipe a worked example and a
transfer example with different bindings. A case can exercise several
recipes. Candidate patterns after the pilot include distinguishing plausible
explanations and comparing alternatives under explicit decision criteria.
Treat the range as an editorial estimate. Extraction depends on demonstrated
reuse, and additional cases should teach a distinct transfer or boundary.

## Pilot and exit criteria

1. Author road safety, program effectiveness, and rule fairness cases. For each, record at least two credible interpretations, their shared observations, and what evidence or criterion would distinguish them. Mark synthetic observations and cite sourced ones.
2. Bind the cases to the existing query engine. Record unsupported semantics explicitly. An editorial cross-reference is insufficient to execute a join. Show missing or invalid bindings as unresolved or invalid, with a reason.
3. Test one pattern across road safety and program effectiveness. Avoidance and selective participation can both change who is observed. Attempt to reuse the same input roles and checks with different case bindings. Deliberately mismatch populations or observation windows, and exercise a missing denominator. Use the rule-fairness case to test applicability limits.
4. Change one assumption or evidence item and compare the traces. Verify that unchanged inputs are identifiable, the affected check can be traced, and a failed check does not silently become an answer.
5. Ask readers to explain the disagreement, identify a decisive missing fact, and reuse the pattern on a second case. Engine checks establish execution behavior. Reader observation establishes whether the comparison is understandable and reusable.

## .roles plan review

| Role | Disposition |
|---|---|
| Compositional Semantics Steward | Finding, major for an undifferentiated record. Local observations and reusable reasoning require explicit bindings and distinct ownership. Resolved in the plan through separate responsibilities and traceable substitutions. |
| Factorization Method Steward | Finding, major for a mandatory standalone Recipe. A familiar decomposition alone does not justify a new entity. Resolved in the plan through a reuse test and an explicit applicability limit. |
| Reference Architecture Editor | Pass at plan level. Factor Guides and Lexicon Reader already own applied explanations. Check existing Procedure Tables for ownership before extracting an independent recipe. |
| Research Integrity & Provenance | Pass at plan level with inputs and results pinned. Defer result review until another reviewer can reconstruct the comparison and distinguish sourced from synthetic observations. |
| Schema Implementer | Defer format approval until the pilot maps to existing contracts. Any extension needs valid and invalid fixtures and must preserve older guides and traces. |
| Product Owner | Pass for the pilot. The reader job is to compare explanations and transfer a reasoning pattern. Defer an independent Recipe if it adds authoring or navigation without demonstrated reuse. |

## Decision

Keep Recipe and Case conceptually distinct and author them together in the initial Factor Guide. The trace reuses the engine's result contract. Extract an independently versioned Recipe only if multiple materially different cases reuse the same input roles and checks with explicit bindings, the engine rejects invalid bindings, and earlier traces remain reproducible after the recipe changes. Consider an existing Procedure Table before introducing a new reference owner. If the shared logic does not survive the pilot, keep it local to the case.

The review approves the pilot design. Result review and schema approval remain open.

The [collection program](LEXICON-COLLECTION-PROGRAM.md) defines the long-range targets, Dewey baseline, and expansion waves.
