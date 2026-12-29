# Electoral threshold and eligibility for allocation

Status: candidate anchor entry

## Orientation

A formal threshold admits or excludes a list at a specified stage. A separate practical barrier arises from the number of seats and the allocation formula. A list that qualifies can still finish without a seat.

**Which vote total makes a list eligible for seat allocation?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `threshold-constituency` | Where does the qualifying test apply? | jurisdiction in which votes are pooled |
| `qualifying-vote-base` | Which votes enter the qualifying fraction? | vote pool used for the threshold |
| `threshold-comparison` | Does a share exactly on the boundary qualify? | cutoff and treatment of equality |
| `alternative-qualification` | Can a local result satisfy a separate route? | independent route into the allocation |
| `effective-barrier` | Can a qualifying list still miss the final seat? | competition for finite seats |

## Root factorization

```text
electoral-threshold
  := jurisdiction in which votes are pooled
   x vote pool used for the threshold
   x cutoff and treatment of equality
   x independent route into the allocation
   x competition for finite seats
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Qualification and allocation | stages in distributing seats | Apply the gate to the specified pool and then run the separate seat rule. |

## Dependencies and stopping boundary

A general classification threshold describes a cutoff. This entry identifies its stage and population in electoral allocation. It cannot predict seat shares without the relevant formula and totals.

## Selection procedure

**Worked example** · A club requires at least one tenth of 300 valid votes to enter an allocation for three seats. A list wins 30 votes.

Include the list in the calculation. Awarding a seat still depends on the other totals and the method.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Seat calculation worksheet | Keep the eligibility column distinct from the column of seats won. |

## Failure signs

A qualifying threshold is reported as a guaranteed seat price.

## Cross-references

- [Political Representation, Constituency, Mandate, Delegation, and Election](political-representation-constituency-mandate-delegation-election.md)
- [Classification threshold and confusion matrix](classification-threshold.md)
- [Comparative Quantity](comparative-quantity.md)
- [District magnitude and seats filled together](district-magnitude.md)

## Sources and provenance

- [ACE Electoral Knowledge Network, thresholds](https://aceproject.org/ace-en/topics/es/esd/esd02/esd02e/esd02e02) · aceproject.org
- [ACE Electoral Knowledge Network, district magnitude](https://www.aceproject.org/ace-en/topics/es/esd/esd02/esd02e/esd02e01) · www.aceproject.org
- [International IDEA, district magnitude and thresholds](https://www.idea.int/sites/default/files/publications/democracy-in-the-making-key-options-in-iraqs-democratization-proces.pdf#page=27) · www.idea.int

The example is synthetic. The choice of distinctions and their application are editorial.
