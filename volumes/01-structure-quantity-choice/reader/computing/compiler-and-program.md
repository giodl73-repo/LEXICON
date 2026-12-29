# Compilers, interpreters and the speed of a program

The language used to implement a compiler affects the work of compiling. The speed of the finished program depends on the instructions and runtime work that the compiler produces. A compiler written in C can emit faster code for another language than a particular C compiler emits for a comparable C program.

## Time two different jobs

A build might spend minutes analyzing a loop and then generate machine code that repeats very little work. Another build might finish quickly and leave that work inside every iteration. Optimizers can exploit facts about aliasing, data layout or constant inputs when the language and program make them available.

## Keep the comparison honest

An interpreter does work while the program runs. A just-in-time compiler may translate frequently used paths during execution. Separate startup, compilation and steady-state time, then compare the same computation, hardware, compiler settings, inputs and outputs. One benchmark cannot establish that a whole language is faster.

## Change one thing

Two compilers emit identical instructions and use the same runtime. Which advantage survives a faster compiler implementation?

It can shorten the build. With the same executable work under the same conditions, the implementation language alone gives no reason to expect a speedup in the finished program.

## Follow the Tables

- [Software Module, Service, and Resource](../../../../tables/entries/software-module-service-resource.md) · `module`
- [System Composition, Architecture, Capability, Interface, and Dependency](../../../../tables/entries/system-composition-dependency.md) · `dependency`

## Sources

- [LLVM tutorial · Compiling to object code](https://releases.llvm.org/18.1.1/docs/tutorial/MyFirstLanguageFrontend/LangImpl08.html)
- [LLVM · Compiler infrastructure](https://llvm.org/pubs/2006-04-25-GelatoLLVMIntro.pdf)
