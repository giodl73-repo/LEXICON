# Virtual machine state and host execution

Status: candidate anchor entry

## Orientation

A virtual machine specifies an abstract state and the effect of each instruction on it. In a stack machine an addition can pop two values and push one result. A host can implement that transition using registers or compiled code. The abstract stack describes behavior even when no matching stack access appears in native instructions.

**Where does a stack instruction get its operands?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `virtual-instruction` | Which instruction stream is being interpreted? | guest instruction set |
| `operand-stack` | Where do the next operands reside in the model? | ordered temporary values |
| `call-frame` | Which invocation owns these locals and temporaries? | activation state |
| `stack-effect` | What is removed and what is pushed? | abstract instruction transition |
| `host-realization` | How does the implementation achieve this effect? | native implementation choice |

## Root factorization

```text
virtual-machine-state
  := guest instruction set
   x ordered temporary values
   x activation state
   x abstract instruction transition
   x native implementation choice
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Operand stack and host stack | temporary storage during execution | Determine whose instruction semantics require the recorded push or pop. |

## Dependencies and stopping boundary

A state transition can be required without dictating the host layout. A source-level call may also disappear during optimization.

## Selection procedure

**Worked example** · A diagram shows 4 and 5 on the operand stack. The next bytecode instruction adds them.

Replace the two entries with 9. A native trace that computes 9 in one register can meet this description.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Instruction list | Make the state before and after an instruction explicit. |

## Failure signs

A debugger report claims a particular physical memory write solely from a bytecode push.

## Cross-references

- [State, Event, Transition, Process, and Lifecycle](state-event-transition-process-lifecycle.md)
- [Software Module, Service, and Resource](software-module-service-resource.md)
- [Software Type, Value, and Function](software-type-value-function.md)
- [Assembly language and the instructions it denotes](assembly-instruction.md)

## Sources and provenance

- [Oracle, structure of the Java Virtual Machine](https://docs.oracle.com/javase/specs/jvms/se26/html/jvms-2.html) · docs.oracle.com
- [WebAssembly specification](https://webassembly.github.io/threads/core/_download/WebAssembly.pdf) · webassembly.github.io

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
