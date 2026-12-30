# Conflicting acceptance and rejection notices

Status: candidate anchor entry

## Orientation

Save both notices and the submission history. Compare the manuscript identifiers, versions, decision stages and any conditions. Ask the editorial office to reconcile the notices in writing before announcing a status. A procedural appeal can follow the venue’s rules once the operative decision and its grounds are clear.

**What should I do if an acceptance is followed by a rejection?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `notice-issuer` | Which office can confirm the current disposition? | authorized channel |
| `notice-object` | Do both messages name this manuscript and revision? | submission identity |
| `notice-condition` | Was an earlier approval conditional? | remaining editorial requirement |
| `superseding-notice` | Does a correction identify the notice it replaces? | explicit supersession |
| `appeal-basis` | What reviewable error is documented under the venue policy? | grounds for reconsideration |

## Root factorization

```text
conflicting-editorial-notices
  := authorized channel
   x submission identity
   x remaining editorial requirement
   x explicit supersession
   x grounds for reconsideration
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Conflicting notice and corrected notice | two incompatible messages | Check whether the authorized office explicitly identifies a mistake and states which disposition governs. |

## Dependencies and stopping boundary

The most recent timestamp can order messages without establishing authority. Venue procedures differ.

## Selection procedure

**Worked example** · A portal says rejected after a letter of acceptance arrived. One shows a transfer number and one a journal number.

Send both identifiers and the dates to the office. Establish whether the notices concern one submission before treating either as a reversal.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Editorial FAQ | Turn a contradiction into a sequence of checks and a specific request for clarification. |

## Failure signs

An author publicly alleges a reversal before noticing that one message concerns a different journal.

## Cross-references

- [Documentary version and revision lineage](document-revision-lineage.md)
- [Policy, Rule, Constraint, Decision, Review, Appeal, and Exception](policy-rule-constraint-decision-exception.md)
- [Reserved decisions and delegated implementation](reserved-decisions.md)
- [Referee recommendations and editorial decisions](referee-recommendation.md)

## Sources and provenance

- [PLOS One, editorial process](https://journals.plos.org/plosone/s/editorial-and-peer-review-process) · journals.plos.org
- [PLOS, assessing reports and making decisions](https://explore.plos.org/editor-resources/editorial-decisions) · explore.plos.org
- [Nature Human Behaviour, appeals](https://www.nature.com/articles/s41562-021-01174-w) · www.nature.com
- [Elsevier, publishing ethics](https://www.elsevier.com/en-gb/about/policies-and-standards/publishing-ethics) · www.elsevier.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
