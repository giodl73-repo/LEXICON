# Finite automata, stacks and Turing machines

A finite automaton carries one of a fixed number of states from symbol to symbol. A pushdown automaton also has a stack. A Turing machine has a read-write tape it can revisit. These idealized models distinguish kinds of memory an algorithm can use.

## What must survive a prefix?

To decide whether a string contains an even number of ones, remember just even or odd. A finite-state machine can do that at any length. To check an arbitrary depth of nested parentheses, keep an opening marker on a stack for each unmatched opening. Reject a close on an empty stack and accept only if the stack is empty at the end.

## Why the distinction matters

Arbitrarily many unmatched depths must be distinguished because they need different closing suffixes. A fixed number of states eventually merges two depths. This separates a regular language from a familiar context-free example. Turing machines can handle both and more. A particular machine may run forever on some inputs.

## Change one thing

What if nesting is limited by the format to nine levels of one bracket type?

A finite set of states can count from zero through nine and record errors. Changing a bound changes the memory problem.

## Follow the Tables

- [State, Event, Transition, Process, and Lifecycle](../../../../tables/entries/state-event-transition-process-lifecycle.md) · `state`
- [State, Event, Transition, Process, and Lifecycle](../../../../tables/entries/state-event-transition-process-lifecycle.md) · `transition`
- [Operational Resource, Capacity, Demand, and Allocation](../../../../tables/entries/operational-resource-capacity-demand.md) · `capacity`

## Sources

- [Virginia Tech OpenDSA · Models of computation and formal languages](https://opendsax.cs.vt.edu/OpenDSA/Books/PIFLA/html/FLOverview.html)
