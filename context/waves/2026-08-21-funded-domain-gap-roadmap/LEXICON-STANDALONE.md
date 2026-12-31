# Lexicon returns to a standalone repository

31 December 2026 · AI-assisted scope and review plan

The canonical repository is [LEXICON](https://github.com/giodl73-repo/LEXICON).
Lexicon is the active product. A local checkout may still be
`repos/knowledge-systems/factorium`. Formarium and Factorium are frozen
historical imports.

## Decision

The owner asked to resume work in the original public repository. Keep the
original repository, Git ancestry and reader URLs. The December study's
[local-only status](LEXICON-OCTAVO-RESULT-REVIEW.md) describes that checkpoint.
The subsequent source handoff covers the reviewed collection work and
credited fixtures. The private Octavo catalog, Drive files, exported books,
scratch queues and local review pages stay outside this repository.

## Review plan

1. **Parliament.** Compare the CHARTER import at
   [bd90659](https://github.com/giodl73-repo/CHARTER/commit/bd90659d69852a596de0431514882133c6f6c7ba)
   to `59e62748c3fdb15d1e5acc82609b9e3124dce1c7`. Preserve the 38 commits
   through `bf9897c1e661c6a58067a3c9c7c73e63ec17acdf` so all sealed
   inputs, design decisions, grades and later comparisons remain addressable.
2. **Editorial.** Carry the reciprocal Environment link forward. Check
   both cited senses by keyboard at a narrow width. Verify the existing
   renderer's CRLF handling with both newline styles.
3. **Assurance.** Rebuild the candidate from source. Compare the full
   native tests and strict custody findings to the original checkout.
   Keep every failed control visible. Only the reviewed inspector source
   and the independently pinned public edition may reach Pages.
4. **Stakeholders.** Verify the search and collection checks, trace replay,
   reader navigation and private Octavo comparison. After the original
   repository is live, route old bookmarks to the correct reader and
   remove the hosted copy from CHARTER.

This change decides where work lives. Semantic review, new book admission
and independent reader evidence keep their existing requirements.
