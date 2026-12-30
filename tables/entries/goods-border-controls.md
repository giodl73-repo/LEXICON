# Customs, product rules and the location of checks

Status: candidate anchor entry

## Orientation

Differences in tariffs or customs treatment can require evidence about origin and duties. Differences in product rules can require regulatory checks even where no tariff is due. Where checks occur depends on the arrangement. For Ireland and Northern Ireland, special rules for goods and controls on certain movements into Northern Ireland help avoid physical checks at the land border.

**Does leaving a single market require a hard land border?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `customs-treatment` | What duties, origin rules or declarations apply? | customs requirements |
| `regulatory-alignment` | Which goods rules are shared or recognized? | product regulation |
| `movement-route` | Which movement of goods is under discussion? | route and destination |
| `inspection-location` | Where is compliance established for that movement? | place of control |
| `special-arrangement` | What agreement changes the default treatment? | agreed exception or system |

## Root factorization

```text
goods-border-controls
  := customs requirements
   x product regulation
   x route and destination
   x place of control
   x agreed exception or system
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Requirement to verify and requirement to stop at the frontier | a shipment must meet conditions | Identify the actual enforcement point. An agreement may retain common rules or arrange verification on a different route. |

## Dependencies and stopping boundary

Rules depend on the goods, date and destination. The Northern Ireland arrangements illustrate a choice of design. They do not eliminate every formality or determine the terms of another border.

## Selection procedure

**Worked example** · A report says tariff-free trade makes all checks unnecessary.

Look separately at origin documentation and product standards. A tariff preference can itself depend on proof of origin.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Trade agreement summary | Trace an actual movement through both regimes before locating a checkpoint. |

## Failure signs

A change in market membership is taken to specify every physical control automatically.

## Cross-references

- [Public Policy, Program, Service, Regulation, and Implementation](public-policy-program-service-regulation-implementation.md)
- [Trade balance, exports and imports](trade-balance.md)
- [Institutional comparison and functional equivalence](institutional-comparison.md)
- [The US president and a bill returned to Congress](presidential-veto.md)

## Sources and provenance

- [Northern Ireland Assembly, the Windsor Framework](https://www.niassembly.gov.uk/assembly-business/brexit-and-beyond/the-windsor-framework) · www.niassembly.gov.uk
- [European Commission, Windsor Framework](https://commission.europa.eu/strategy-and-policy/relations-united-kingdom/eu-uk-withdrawal-agreement/windsor-framework_en) · commission.europa.eu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
