# Quorum and voting thresholds

Status: candidate anchor entry

## Orientation

A quorum rule determines whether a body has the participation required for an item. A voting rule determines what support a motion needs. Abstentions, absences and exclusions can affect these calculations differently under different procedures.

**Did enough members participate to transact business, and did the motion carry?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `eligible-membership` | Who can participate under this procedure? | members entitled to count for the item |
| `attendance-at-decision` | Who was present at the relevant moment? | eligible members present when the question is put |
| `quorum-threshold` | Was the body able to transact the item? | minimum presence for this business |
| `vote-denominator` | Which group determines the required support? | all members, those present or votes cast |
| `motion-result` | Did the motion satisfy the vote threshold? | support compared with the applicable voting rule |

## Root factorization

```text
meeting-quorum
  := members entitled to count for the item
   x eligible members present when the question is put
   x minimum presence for this business
   x all members, those present or votes cast
   x support compared with the applicable voting rule
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A majority of votes cast and a quorate meeting | more yes votes than no votes | Verify required presence when the item was reached before counting votes under the specified denominator. |

## Dependencies and stopping boundary

A constitutive rule gives an act institutional standing. A meeting requires separate accounts of eligible presence and support for the proposal. Local rules determine the treatment of abstentions.

## Selection procedure

**Worked example** · A board requires six present and a majority of votes cast. Six attend, three vote yes, two vote no and one abstains.

The meeting has six present and three of five votes cast favor the motion under this rule. A majority of all six would be different.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Meeting minutes | Record attendance changes and the voting denominator beside the tally. |

## Failure signs

An opening attendance count is used for a later vote after several departures.

## Cross-references

- [Institution, Constitutive Norm, Regulative Norm, Social Object, Status Function, and Reified Relationship](institution-constitutive-regulative-social-object-status-function-reified-relationship.md)
- [Policy, Rule, Constraint, Decision, Review, Appeal, and Exception](policy-rule-constraint-decision-exception.md)
- [Conflicts of interest, disclosure and recusal](conflict-of-interest-management.md)

## Sources and provenance

- [US Senate, rules of procedure](https://www.rules.senate.gov/rules-of-the-senate) · www.rules.senate.gov
- [US Senate, legislative glossary](https://www.senate.gov/glossary/) · www.senate.gov

The example is synthetic. The choice of distinctions and their application are editorial.
