# What assembly language reveals about a sensor

Assembly language is useful when a programmer needs to see which machine operations a compiler chose. If a sensor’s negative readings turn into large positive numbers, the load instruction can show whether the processor extended the sign or filled the upper bits with zeros.

## One byte and two results

Suppose a device uses a signed eight-bit value in two’s complement and sends eight one bits for minus one. On RISC-V a signed byte load, `lb`, extends the sign into the rest of the register. An unsigned byte load, `lbu`, places zeros above that byte and produces 255. The bits from the device were identical.

## Look in the right place

Read the device’s format first. Then inspect a listing for this target and follow later instructions that use the value. A high-level type change may be the cleanest repair. The assembly view lets you check that the generated operation now preserves the intended interpretation.

## Change one thing

The device manual says 255 marks a missing sample. Should every such byte become a measured value of minus one?

No. A reserved code must be recognized before it becomes a measurement. The instruction supplies an interpretation of bits, while the data contract supplies their meaning.

## Follow the Tables

- [Assembly language and the instructions it denotes](../../../../tables/entries/assembly-instruction.md) · `instruction-mnemonic`
- [Assembly language and the instructions it denotes](../../../../tables/entries/assembly-instruction.md) · `emitted-instruction`
- [Digital representation of continuous quantities](../../../../tables/entries/digital-representation.md) · `digital-codeword`
- [Did this single spelling turn into two instructions on board A?](../../../../guides/atlas/locate-the-machine-step.md#source-expansion)

## Sources

- [University of San Francisco · Reading bytes on RISC-V](https://cs631-s26.cs.usfca.edu/lectures/06-cs631-2026-03-03-riscv-assembly-2/)
- [Cornell, RISC-V assembly and control flow](https://www.cs.cornell.edu/courses/cs3410/2025sp/notes/riscv-mem_ctrl.html)
