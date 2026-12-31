# Switch costs and mixed-task blocks

Status: candidate anchor entry

## Orientation

Compare correct responses after a task switch with repetitions in the same mixed block. That difference estimates a local switch cost. Comparing mixed-block repeats with a single-task block asks about mixing costs. Match preparation time and consider errors, cue changes and repeated responses.

**Why does a new rule slow me down even when I know it?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `task-set` | Which rule maps the stimulus to an answer? | current task rule |
| `transition-type` | Did the rule change from the prior trial? | switch or repeat |
| `preparation-interval` | How long was the rule available before the item? | cue to stimulus time |
| `local-switch-cost` | How do switches compare with mixed-block repeats? | within-block contrast |
| `mixing-cost` | How do repeats compare across mixed and pure blocks? | between-block contrast |

## Root factorization

```text
task-switch-cost
  := current task rule
   x switch or repeat
   x cue to stimulus time
   x within-block contrast
   x between-block contrast
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Switching and mixing | a session uses two tasks | Keep the mixed block fixed for the first comparison. Hold the repeated rule fixed for the second. |

## Dependencies and stopping boundary

Dividing attention concerns competing activities. A sequential cost can arise when only one rule is needed at a time.

## Selection procedure

**Worked example** · A card sorter takes 700 milliseconds on a switch, 610 on repeats in a mixed run and 560 in a pure run.

The local switch difference is 90 milliseconds. The mixed-repeat difference is 50. Check accuracy before interpreting the longer time.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Reaction-time summary | Choose the denominator trials for a claim about a rule change. |

## Failure signs

The full 140-millisecond gap is attributed solely to switching the last rule.

## Cross-references

- [Divided attention and costs of a second task](divided-attention.md)
- [Interleaved practice and choosing an approach](interleaved-practice.md)
- [Working memory and the work done during a delay](working-memory.md)
- [Attentional blink in a rapid stream](attentional-blink.md)

## Sources and provenance

- [Monsell, task switching](https://pubmed.ncbi.nlm.nih.gov/12639695/) · pubmed.ncbi.nlm.nih.gov
- [Cognitive control processes in task switching](https://pmc.ncbi.nlm.nih.gov/articles/PMC7171593/) · pmc.ncbi.nlm.nih.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
