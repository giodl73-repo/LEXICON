# Survival bias in historical series

Status: candidate anchor entry

## Orientation

A series of surviving records can change composition after a loss, transfer or retention decision. Comparing the losses across towns or periods helps distinguish a change in survival from a change in the activity being counted.

**Did an activity decline or did fewer of its records survive?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `survival-event` | What disturbed the series? | event affecting retention or loss |
| `survival-year` | When could the disturbance affect the comparison? | year the evidence base changed |
| `original-series` | How many records once existed? | expected holdings from an independent list |
| `survival-fraction` | What share survives in each group? | coverage relative to the original series |
| `survival-correction` | What comparison remains possible? | subset with defensible coverage |

## Root factorization

```text
record-survival-bias
  := event affecting retention or loss
   x year the evidence base changed
   x expected holdings from an independent list
   x coverage relative to the original series
   x subset with defensible coverage
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Survival bias and falling production | a smaller surviving count | Compare an earlier inventory with the material still present. |

## Dependencies and stopping boundary

Archival silence can begin when nobody writes a record. This analysis needs evidence that records existed and survived unequally. Missing values may remain unrecoverable.

## Selection procedure

**Worked example** · An inventory lists 100 ledgers for each district. Today one district has 90 and the other 30.

Report survival of 90 and 30 percent before using ledger counts to compare activity.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Chronological tally | Reconstruct how the sample changed after records were made. |

## Failure signs

A better-preserved town is automatically called busier.

## Cross-references

- [Archival silence and survival bias](archival-silence.md)
- [Sampling frame and coverage error](frame-coverage.md)
- [Historical comparison and commensurability](historical-comparison.md)
- [First attestation and the age of a usage](first-attestation.md)

## Sources and provenance

- [Silences and bias, UMBC Special Collections](https://lib.guides.umbc.edu/specialcollections/archivalsilences) · lib.guides.umbc.edu
- [Gaps and silences in archives, Cal Poly](https://guides.lib.calpoly.edu/archives/critical) · guides.lib.calpoly.edu
- [Researching archival collections, Ohio University](https://libguides.library.ohio.edu/archives-speccollections/silences) · libguides.library.ohio.edu

The example is synthetic. The choice of distinctions and their application are editorial.
