# An anti-Bloom filter for repeat tickets

An anti-Bloom filter can reverse the usual error guarantee. Store a limited number of whole ticket IDs. Report a repeat only when an occupied slot holds exactly the ID just presented. A hit establishes a prior insertion, while a miss might mean that the old ID was evicted.

## Run three arrivals

Assign each ticket a fixed slot. Suppose amber and indigo share slot 8. Amber arrives first, then indigo takes its place. Amber arrives again. The comparison fails and the system misses a genuine repeat. None of these three arrivals can cause a first-time ticket to be reported as repeated.

## Which error can the door tolerate?

A conventional insertion-only Bloom filter can prove absence when a bit is clear. Its positive results can be false. The bounded cache is useful for directing a known repeat to a human checker. Use a durable ledger if every repeat must be found, and keep ticket identity distinct from the identity of the visitor.

## Change one thing

We keep only the first four characters of each ID. Does the guarantee survive?

Two different IDs can now appear equal. Unless that prefix is itself a unique key, an apparent repeat can be a new ticket.

## Follow the Tables

- [Bloom filters and one-sided membership](../../../../tables/entries/bloom-membership.md) · `negative-guarantee`
- [Remembered keys and the reverse Bloom question](../../../../tables/entries/bounded-key-cache.md) · `retained-hit`
- [Remembered keys and the reverse Bloom question](../../../../tables/entries/bounded-key-cache.md) · `forgotten-repeat`
- [May the scanner mark a ticket as previously presented on a cache hit?](../../../../guides/atlas/read-a-memory-shortcut.md#repeated-ticket)

## Sources

- [Stanford, approximate membership](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1206/lectures/esoteric-data-structures/)
- [Virginia, direct-mapped caches](https://www.cs.virginia.edu/~cr4bd/3130/S2026/readings/cache.html)
- [Stream processing with bounded memory](https://bravenewgeek.com/stream-processing-and-probabilistic-methods/)
