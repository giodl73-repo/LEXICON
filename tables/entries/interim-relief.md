# Interim relief and the final disposition

Status: candidate anchor entry

## Orientation

An interim measure can direct conduct for a limited period before final resolution. Identify the addressee, the precise act and the condition that ends or changes the direction. The order may matter immediately while larger claims remain open.

**What does a temporary order do while a dispute is pending?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `provisional-measure` | What has been ordered for now? | temporary instruction in a pending dispute |
| `order-recipient` | Who is addressed? | person bound by the direction |
| `required-restraint` | Which acts does the order cover? | conduct limited during the interval |
| `duration-of-order` | When does the measure cease or change? | endpoint or review condition |
| `reserved-merits` | What has the body left undecided? | questions awaiting final decision |

## Root factorization

```text
interim-relief
  := temporary instruction in a pending dispute
   x person bound by the direction
   x conduct limited during the interval
   x endpoint or review condition
   x questions awaiting final decision
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Immediate effect and final resolution | consequences of a ruling | Read the end condition and any reservation of issues for a later hearing. |

## Dependencies and stopping boundary

A prohibition classifies a direction. Interim relief adds its place in a pending proceeding. An order preserving an object need not settle ownership.

## Selection procedure

**Worked example** · A panel directs a club to keep a banner in storage until a hearing on title.

Record the storage obligation while leaving title open.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Order abstract | State the end event alongside the temporary direction. |

## Failure signs

An order preventing disposal is indexed as an award of ownership.

## Cross-references

- [Law, Legal Rule, Precedent, Judgment, Remedy, and Enforcement](law-legal-rule-precedent-judgment-remedy-enforcement.md)
- [Deontic Obligation, Permission, Prohibition, Optionality, Waiver, and Exemption](deontic-obligation-permission-prohibition-optionality-waiver-exemption.md)
- [Force](force.md)
- [Compensatory damages and the loss being addressed](compensatory-damages.md)

## Sources and provenance

- [Rule 65. Injunctions and Restraining Orders](https://www.law.cornell.edu/rules/frcp/rule_65) · www.law.cornell.edu
- [temporary restraining order](https://www.law.cornell.edu/wex/temporary_restraining_order) · www.law.cornell.edu

The example is synthetic. The choice of distinctions and their application are editorial.
