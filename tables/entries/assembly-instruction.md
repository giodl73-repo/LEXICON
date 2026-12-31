# Assembly language and the instructions it denotes

Status: candidate anchor entry

## Orientation

Assembly is a symbolic language tied to a target instruction set and assembler. It lets a programmer name operations, registers and locations. Labels can name addresses without emitting an instruction. Directives can reserve data and a pseudo-instruction may expand into several real instructions. Inspect the assembled listing for the chosen target.

**Is one line of assembly always one machine instruction?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `assembler-target` | Which instruction set and syntax govern this file? | dialect and target |
| `instruction-mnemonic` | What operation does this spelling request? | symbolic operation |
| `assembler-label` | What address does this name denote? | symbol binding |
| `emitted-instruction` | What instruction bytes does the assembler emit here? | encoded instruction sequence |
| `assembly-directive` | Which instruction to the assembler changes layout or data? | translation directive |

## Root factorization

```text
assembly-instruction
  := dialect and target
   x symbolic operation
   x symbol binding
   x encoded instruction sequence
   x translation directive
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Label and instruction | text in an assembly listing | Inspect whether the line gives a location a name or emits an operation for execution. |

## Dependencies and stopping boundary

The assembler listing can precede linker changes. Use the final executable for a claim about final addresses.

## Selection procedure

**Worked example** · A student counts a label, a load and an add as three processor steps.

Follow the listing offsets. If the label shares the load address and the two operations each emit one instruction, the block has two instructions.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Mnemonic glossary | Join symbolic source to the exact emitted operations. |

## Failure signs

A performance estimate treats every source line as an executed instruction.

## Cross-references

- [Software Type, Value, and Function](software-type-value-function.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Software Module, Service, and Resource](software-module-service-resource.md)
- [Virtual machine state and host execution](virtual-machine-state.md)

## Sources and provenance

- [Cornell, RISC-V assembly and control flow](https://www.cs.cornell.edu/courses/cs3410/2025sp/notes/riscv-mem_ctrl.html) · www.cs.cornell.edu
- [GNU assembler manual](https://sourceware.org/binutils/docs/as/GNU-Assembler.html) · sourceware.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
