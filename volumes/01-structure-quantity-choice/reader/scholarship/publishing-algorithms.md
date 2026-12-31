# Publishing pseudocode, executable code and a reproducible result

Pseudocode communicates an algorithm while abstracting from a particular programming language. Runnable code lets another researcher inspect an implementation or try to reproduce a result. Publishing executable software is welcomed or requested in many computational venues. Check the venue's instructions before treating either format as a substitute for the other.

## A queue with tied priorities

A short description can make the selection rule easy to see. State explicitly what breaks ties. A repository can show the actual data structure and preserve the implementation used in the measurements. If timing depends on a particular library, readers need that version and the experimental settings.

## A useful division of labor

Keep the reasoning and the choices that affect correctness in the paper. Supply a versioned artifact, installation instructions, a small allowed input and the expected output for the test run where sharing is permitted. A large code listing in print can hide the idea even when the same code is invaluable as an artifact.

## Change one thing

The program runs on the reviewer’s machine. Has it reproduced the reported result?

Successful execution settles one question. Compare the inputs, settings and outputs against the reported experiment as a separate check.

## Follow the Tables

- [Software Module, Service, and Resource](../../../../tables/entries/software-module-service-resource.md) · `module`
- [Requirement, Specification, Verification, and Validation](../../../../tables/entries/requirement-specification-verification-validation.md) · `verification`
- [Data citation, versions and subsets](../../../../tables/entries/data-version-citation.md) · `release-designation`
- [Does the old reference still identify the harbor map?](../../../../guides/atlas/identify-the-release.md#harbor-map)

## Sources

- [ACM SIGSIM PADS · Artifact evaluation](https://sigsim.acm.org/conf/pads/2024/blog/artifact-evaluation/)
- [Nature Methods · Software with impact](https://www.nature.com/articles/nmeth.2880)
