# Local measures in historical accounts

Status: candidate anchor entry

## Orientation

A familiar measure name can designate different magnitudes across periods, places and commodities. A historical conversion identifies the rule in use for the transaction. A named container can also appear as a package without any verified capacity.

**Which gallon or bushel did the clerk mean?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `measure-locality` | Which market or jurisdiction used the term? | place of record |
| `measure-commodity` | What was bought or delivered? | commodity-specific convention |
| `measure-period` | When did the definition apply? | dated local standard |
| `measure-equivalent` | What evidence fixes its magnitude? | conversion from a matched source |
| `container-practice` | How was the vessel filled? | practice affecting actual delivery |

## Root factorization

```text
historical-measures
  := place of record
   x commodity-specific convention
   x dated local standard
   x conversion from a matched source
   x practice affecting actual delivery
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Named capacity and package | the ledger names a container | Find a rule for the commodity before treating each vessel as an equal volume. |

## Dependencies and stopping boundary

Unit conversion assumes an identified unit. A place name alone may leave competing local practices. A volume cannot establish a mass without more information.

## Selection procedure

**Worked example** · A market register assigns one basket 12 liters of fruit and 15 liters of loose grain. A grain sale lists four baskets.

The grain rule gives 60 liters. The fruit rule would give 48 for a different sale.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Conversion table | Condition the factor on the local use of the name. |

## Failure signs

A later national measure is silently substituted for an older market unit.

## Cross-references

- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Geometric Measure](geometric-measure.md)
- [Historical comparison and commensurability](historical-comparison.md)
- [Days of labor and the historical wage equivalent](historical-wage-equivalent.md)

## Sources and provenance

- [bushel - Yorkshire Historical Dictionary](https://yorkshiredictionary.york.ac.uk/words/bushel) · yorkshiredictionary.york.ac.uk
- [Local units in Ottoman tax registers, University of Connecticut](https://ottoman.uconn.edu/units/tahrir-units/) · ottoman.uconn.edu
- [Volumes or capacity, University of Nottingham](https://www.nottingham.ac.uk/manuscriptsandspecialcollections/researchguidance/weightsandmeasures/volumes.aspx) · www.nottingham.ac.uk

The example is synthetic. The choice of distinctions and their application are editorial.
