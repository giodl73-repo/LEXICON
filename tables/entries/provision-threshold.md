# Conditional pledges and a public good’s provision point

Status: candidate anchor entry

## Orientation

A threshold arrangement specifies the total commitment needed to provide a good and what happens if the goal is missed. An all-or-nothing provision rule can protect contributors from paying for a project that never starts. It can leave a free-rider incentive if noncontributors also benefit once others reach the target.

**When does a pledge become enough to get a shared project built?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `pledge-unit` | Which promised contributions count toward provision? | eligible commitment |
| `provision-point` | What total triggers the project? | threshold requirement |
| `assurance-rule` | What happens to money below the threshold? | refund or release provision |
| `pivotal-contribution` | Would removing this pledge change whether the goal is met? | threshold dependence |
| `benefit-access` | Who gains if the project proceeds regardless of payment? | beneficiary reach |

## Root factorization

```text
provision-threshold
  := eligible commitment
   x threshold requirement
   x refund or release provision
   x threshold dependence
   x beneficiary reach
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Assurance problem and free riding | people hesitate to contribute | Ask whether the person fears paying for a failed project or expects to enjoy a successful one without paying. |

## Dependencies and stopping boundary

The public good entry explains exclusion and rivalry. The funding mechanism adds a threshold, timing and treatment of failed pledges. Actual contracts may differ.

## Selection procedure

**Worked example** · A neighborhood needs 1,000 for a public clock. It has 950 in valid conditional pledges, and a household promises 50.

The pledge is pivotal at that total. If others had already pledged 1,100, the household might see the clock without contributing. The refund rule alone cannot prevent free riding.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Donation ledger | Locate which commitment changes provision and which problem a refund solves. |

## Failure signs

A committee says the threshold guarantees that every beneficiary contributed.

## Cross-references

- [Public goods, nonrivalry and exclusion](public-good.md)
- [Collective Action Provision and Appropriation Shortfalls](collective-action-provision-and-appropriation-shortfalls.md)
- [Incentive, Alignment, Externality, Moral Hazard, and Adverse Selection](incentive-alignment-externality-moral-hazard-adverse-selection.md)
- [Activity cost drivers and shared overhead](overhead-driver.md)

## Sources and provenance

- [Rondeau and colleagues, threshold public goods](https://econweb.ucsd.edu/~jandreon/Econ264/papers/Rondeau%20et%20al%20JPubE%201999.pdf) · econweb.ucsd.edu
- [OpenStax, public goods and free riding](https://openstax.org/books/principles-microeconomics-3e/pages/13-3-public-goods) · openstax.org
- [Stanford Encyclopedia of Philosophy, the free rider problem](https://plato.stanford.edu/entries/free-rider/) · plato.stanford.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
