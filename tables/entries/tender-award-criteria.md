# Tender award criteria and scoring weights

Status: candidate anchor entry

## Orientation

Award criteria compare eligible offers against announced priorities. A condition of participation may screen suppliers before any score is calculated. A weight matters together with the range of the scores to which it applies.

**Which aspects determine the ranking of eligible offers?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `award-attribute` | What aspect of the proposed delivery earns points? | dimension on which offers compete |
| `tender-scoring-scale` | How is performance translated to a score? | mapping from evidence to points |
| `award-weight` | What influence does that score have on the total? | contribution assigned to a dimension |
| `minimum-quality-gate` | Can a strong price offset a low quality mark? | score required to remain eligible |
| `ranking-rule` | How are the final positions determined? | method of combining eligible scores |

## Root factorization

```text
tender-award-criteria
  := dimension on which offers compete
   x mapping from evidence to points
   x contribution assigned to a dimension
   x score required to remain eligible
   x method of combining eligible scores
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Eligibility and ranking | conditions published for a tender | Check pass requirements before adding any weighted score. |

## Dependencies and stopping boundary

A general criterion describes a basis for judgment. Tender comparison ties its use to the disclosed method and the stage reached. Conflicts of interest need their own review.

## Selection procedure

**Worked example** · Quality and price each use a ten-point scale with weights of 60 and 40 percent. A proposal scores eight on quality and five on price.

The weighted score is 6.8 if the proposal cleared any separate minimum.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Score sheet | Rebuild the ranking using the published scale and weights. |

## Failure signs

The winning proposal is selected first and the weight is adjusted afterward.

## Cross-references

- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Policy, Rule, Constraint, Decision, Review, Appeal, and Exception](policy-rule-constraint-decision-exception.md)
- [Conflicts of interest, disclosure and recusal](conflict-of-interest-management.md)
- [Whole-life cost and the period of comparison](whole-life-cost.md)

## Sources and provenance

- [World Bank, rated criteria](https://www.worldbank.org/ext/en/what-we-do/project-procurement/rated-criteria) · www.worldbank.org
- [Guidance: Assessing Competitive Tenders (HTML)](https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/assessing-competitive-tenders-html) · www.gov.uk
- [EU public procurement directive 2014/24, award criteria and life-cycle costing](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02014L0024-20240101) · eur-lex.europa.eu

The example is synthetic. The choice of distinctions and their application are editorial.
