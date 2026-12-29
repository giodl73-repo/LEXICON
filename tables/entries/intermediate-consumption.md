# Intermediate consumption and fixed inputs

Status: candidate anchor entry

## Orientation

Intermediate consumption records goods and services transformed or used up as inputs in production. A durable asset used across periods is treated differently under capital accounting. A purchase date may differ from the time of use when inputs go into inventory.

**Which goods and services are used up in current production?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `input-purpose` | Was the item acquired for the production process? | role of a purchase in production |
| `use-period` | When did the producer use the item? | period in which inputs were consumed |
| `transformed-input` | What became part of the output? | material incorporated into another product |
| `purchased-service-input` | What outside work supported this period's output? | service used in current production |
| `fixed-asset-boundary` | Will the asset provide services across periods? | distinction between current use and durable investment |

## Root factorization

```text
intermediate-consumption
  := role of a purchase in production
   x period in which inputs were consumed
   x material incorporated into another product
   x service used in current production
   x distinction between current use and durable investment
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Buying and consuming an input | acquisition of production materials | Reconcile opening stocks, purchases and closing stocks to identify use. |

## Dependencies and stopping boundary

A tool is a kind of artifact. The accounting question concerns how its services enter production over time. Local capitalization policies require their own evidence.

## Selection procedure

**Worked example** · A print shop buys twenty packs of paper, uses twelve and stores eight. It also acquires a press expected to serve for years.

Trace the twelve packs to current use, retain the eight in stock and examine the press as an asset.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Input register | Mark current use, remaining stock and durable assets separately. |

## Failure signs

The shop treats the entire press purchase as paper consumed in the week of installation.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Material, Object, Artifact, Tool, and Manufacturing Process](material-object-artifact-tool-manufacturing-process.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Gross domestic product and final production](gross-domestic-product.md)

## Sources and provenance

- [ONS, methodological improvements to UK trade and GDP](https://www.ons.gov.uk/economy/grossdomesticproductgdp/articles/methodologicalimprovementstouktradeandgdp/2022-09-26) · www.ons.gov.uk
- [BEA, gross output and value added](https://www.bea.gov/help/faq/1197) · www.bea.gov

The example is synthetic. The choice of distinctions and their application are editorial.
