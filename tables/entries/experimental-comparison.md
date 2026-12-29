# Experimental manipulation and observational comparison

Status: candidate anchor entry

## Orientation

Experimental comparison uses a deliberate intervention to create a contrast. In an observational comparison, differences can arise through choice, exposure or circumstances. The route into each group constrains the inference available from an outcome difference.

**What creates the comparison?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `experimental-manipulation` | What did the investigator deliberately alter? | factor and imposed levels |
| `observational-contrast` | How did units come to differ without that assignment? | preexisting variation and selection path |
| `experimental-unit` | What can receive a condition independently? | unit receiving the intervention |
| `comparison-condition` | Which alternative supplies the baseline? | reference treatment or exposure |
| `outcome-ascertainment` | How and when is the same endpoint recorded across groups? | measurement protocol and follow-up |

## Root factorization

```text
experimental-comparison
  := factor and imposed levels
   x preexisting variation and selection path
   x unit receiving the intervention
   x reference treatment or exposure
   x measurement protocol and follow-up
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Assignment and observation | two groups with outcomes | Reconstruct the decision that placed each unit in a group. |

## Dependencies and stopping boundary

Causal reasoning describes effects. The present owner distinguishes how a contrast is constructed before the analyst chooses an effect measure.

## Selection procedure

**Worked example** · One school offers tutoring to volunteers. A second allocates limited invitations by lottery. Both compare later attendance, but the source of the invitation differs.

Reconstruct offer, uptake and follow-up separately. Distinguish the contrast between invitations from one between actual attendees.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Outcome table | Recover how groups formed before interpreting their differences. |

## Failure signs

The existence of two groups is taken as proof that conditions were assigned.

## Cross-references

- [Association, Causal Effect, Influence, Mechanism, Intervention, and Attribution](causal-reasoning.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)

## Sources and provenance

- [1.4 Experimental Design and Ethics - Statistics · OpenStax](https://openstax.org/books/statistics/pages/1-4-experimental-design-and-ethics) · openstax.org
- [2.3 Analyzing Findings - Psychology · OpenStax](https://openstax.org/books/psychology/pages/2-3-analyzing-findings) · openstax.org

The example is synthetic. The comparison is an editorial application of the cited material.
