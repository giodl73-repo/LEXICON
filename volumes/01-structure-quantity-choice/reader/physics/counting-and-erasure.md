# How far could a perfectly efficient computer count?

Even the energy of the Milky Way would not fix a computer’s last count. Specify the energy available for a particular operation, its cost, memory, time and what must happen to old information. A reversible increment on a fixed register can cycle through states. A permanent record of every value makes a very different demand.

## One conditional bound

Suppose each step must erase one independent unbiased bit in a symmetric memory coupled to a bath at absolute temperature T. In the ideal isothermal model the minimum work per reset is kBT ln 2, where kB is Boltzmann’s constant. With energy E available for that work, at most the whole-number part of E/(kBT ln 2) such steps fit, ignoring other costs. This bound is conditional on the erasure model.

## A count is also a representation

An unsigned b-bit register beginning at zero has largest ordinary value (2^b) − 1, one less than the number of states. The next modular increment wraps to zero. A huge energy supply does not add a bit. Allowing more memory changes the largest representable number, even if the work per reset stays fixed.

## Change one thing

The design specification drops the requirement to erase one bit per step. Can we still divide E by the same cost to count steps?

No. The bound applies to resets under the stated conditions. A new argument must relate the operations of this design to those resets.

## Follow the Tables

- [Landauer’s bound and the energy of losing a bit](../../../../tables/entries/landauer-erasure.md) · `logical-erasure`
- [Landauer’s bound and the energy of losing a bit](../../../../tables/entries/landauer-erasure.md) · `operation-account`
- [Digital representation of continuous quantities](../../../../tables/entries/digital-representation.md) · `digital-codeword`
- [Does the one-bit floor bound the device’s claimed step count?](../../../../guides/atlas/trace-the-energy-budget.md#reset-counter)

## Sources

- [Stanford Encyclopedia of Philosophy, information processing and thermodynamic entropy](https://plato.stanford.edu/entries/information-entropy/)
- [Nature, experimental test of Landauer’s principle](https://www.nature.com/articles/nature10872)
- [IBM Research · Landauer’s principle and reversible computation](https://research.ibm.com/publications/notes-on-landauers-principle-reversible-computation-and-maxwells-demon)
