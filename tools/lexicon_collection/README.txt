LEXICON  /  WAVE 5                                              sim-82
Internal candidate  |  30 December 2026

OPEN START-HERE.html

Extract the entire folder to a short path. Open START-HERE.html in a
current desktop browser with JavaScript enabled. Keep the directory tree
together. No server or sign-in is required. The reference, Reader, cases
and comparison all work offline. External citations and original posts
require a connection. Some sources require library access.

Try one question
    On the opening page, select Ty and Lee. The roster requires at least
    one signature. Two exclusions leave a third pair untested. Turn on
    the last exclusion and try again. Inspect the actual tests, open the
    Table or follow the recipe to a different problem.

Find an entry or a worked decision
    lexicon/index.html          Search both books by word or question
    lexicon/tables.html         Browse 1,000 canonical Tables
    lexicon/readings.html       400 short readings across 20 shelves
    lexicon/atlas.html          250 recipes and 1,000 worked cases
    lexicon/coverage.html       Where the collection has examples
    output/pdf/                 Both books with navigable contents
    REGISTER.html               200 additions and 250 new case links
    SOURCES.html                Source inventory for the additions

Review the evidence
    QUESTIONS.html              400 questions, all attempts and controls
    CREDITS.html                Post, author, community and license
    REPORT.html                 Scope, results and limits
    REVIEW.html                 Editorial role review
    PLAN.html                   Commission and acceptance conditions
    PLAN-REVIEW.html            Amendments from the planning review
    PROTOCOL.html               Criteria fixed before the fourth set
    previous/index.html         Earlier search edition, sim-81
    SHA256SUMS.txt              Each regular file except this list

The fourth sample supplied 100 unfamiliar titles. The old edition gave
2 direct answers among the first five grouped results for the full title.
The candidate gave 3 direct answers, 20 partial answers and 77 misses.
A single shorter retry took the best of the two attempts to 4 direct.
All 300 development titles now have a direct answer. They were used to
write the edition and cannot estimate performance on new questions.

These are simulated searches with editorial judgments. No readers took
part. The post-score follow-up on each new question is separate from
the scored results. It cannot add credit to this edition. The printed
Atlas uses synthetic examples. A complete result concerns the stated
checks on the supplied facts. It does not establish a real-world claim.

CHECK THE COPY

From the extracted folder with Python 3.11 or later, run

    python -B tools/verify_lexicon_collection.py

This reads the checksums, local HTML links, Markdown file references,
book receipts and five generations of query files. It also compares earlier cases after changing
only the reference line back to its original value. A checksum list tests
consistency with the delivered copy. Keep the external ZIP checksum for
a separate transfer check.

With Node.js available, also replay 4,000 ranked lists and recompute the
study. The original browser observations are checked as saved receipts.

    python -B tools/verify_lexicon_collection.py --study

To execute all 5,250 native queries with their own editions, add the
following option to either command. Substitute the full path to your
trusted executable. Allow time for the native checks.

    --lexicon "C:\path\to\lexicon.exe"

The packet includes neither a binary nor a build environment. To build
the checker, use cargo build --locked in the LEXICON source checkout.
The books were produced from the clean source revision
933e074418cf6926d72fbe83c5267c2d101d6563. A new native binary can have
a different file digest. The prior replay receipts retain their own
compiler output and original reference identities. The later comparison,
review and packet are separate from that sealed source revision.

INSPECT THE INPUTS

data/ retains repository paths for the source Tables, applied readings,
guides, case records, reference files and supporting material. It is a
reading and replay subset. It does not replace a full Git checkout.

    data/guides/atlas/ledger.json     Owners, bindings, tests and results
    data/guides/atlas/coverage.tsv    Exact sense and guide matrix
    data/traces/                      2,000 current native queries
    data/wave-N-original/             Earlier receipts and query files
    data/dewey/                       Placement checks and comparison
    data/verification/                Build receipts, readings and examples
    fixtures/lexicon-destination/     Locks, judgments, scores and next work
    evidence/queries/                 Both editions and all three controls
    evidence/prior/                   Original sim-81 development rankings

See fixtures/lexicon-destination/README.md for the study sequence.
In data/verification/regression/commands.tsv, $d denotes the local DEWEY
executable. The matching logs preserve the tests as run in the checkout.
The legacy Geometric reference structure page points at an absent Space
root. A labeled navigation note occupies that path only in data/. It has
no standing as a Lexicon entry. The original pages and books are unchanged.

PUBLICATION STATUS AND RIGHTS

The collection has reached its count targets. Publication remains open.
The custody report shows 56 inherited discrepancies. The Rust suite has
three inherited failures. This packet does not replace an independent
review, library classification or a study with actual readers.

LEXICON is the public repository name. Lexicon is the active product.
repos/knowledge-systems/factorium is a historical checkout path.
Factorium and Formarium imports remain frozen. See LICENSE for the
software terms and LICENSE-CONTENT.md for original content by
Gio Della-Libera. Public question titles retain the individual licenses
and creator credits in CREDITS.html. External works remain with their
respective rights holders.
