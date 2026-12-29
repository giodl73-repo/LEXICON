# Processes, threads, concurrency and parallelism

A process normally supplies an address space and resources for a running program. A thread is an execution path with its own registers and stack. Threads of one process can share data. Concurrency describes work that can make progress over overlapping periods. Parallelism means work actually executing at the same time.

## A two-part editor

One thread accepts typing while another prepares a preview. On one core they can take turns so the editor stays responsive. On separate cores they can also run in parallel. Either arrangement needs a rule for which version of the document the preview is allowed to read.

## Move the boundary

Put the preview in another process. An ordinary pointer into the editor’s memory no longer suffices. Send a snapshot or arrange explicit shared memory. Isolating the work this way changes the sharing and failure boundaries. It does not guarantee a speedup.

## Change one thing

A program launches eight threads and finishes no faster. Did concurrency fail?

The threads may be waiting on one resource, taking turns on a core or spending time coordinating. Elapsed time alone cannot identify which.

## Follow the Tables

- [Coordinated Work: Plan, Task, Milestone, Workflow, Coordination, and Recovery](../../../../tables/entries/coordinated-work.md) · `concurrency`
- [Software Module, Service, and Resource](../../../../tables/entries/software-module-service-resource.md) · `resource`
- [Coordinated Work: Plan, Task, Milestone, Workflow, Coordination, and Recovery](../../../../tables/entries/coordinated-work.md) · `task`

## Sources

- [Cornell University · Threads and shared memory](https://www.cs.cornell.edu/courses/cs3410/2026sp/notes/threads.html)
