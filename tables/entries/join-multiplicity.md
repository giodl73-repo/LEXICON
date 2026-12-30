# Join multiplicity and unmatched rows

Status: candidate anchor entry

## Orientation

An inner join emits a row for each pair satisfying its condition. A left outer join also emits a null-extended row for each unmatched left row. Multiple matches can repeat a customer’s balance. A later filter on the right side can remove the unmatched rows again.

**How can joining two tables add rows and lose customers at once?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `join-predicate` | What makes a pair match? | row comparison condition |
| `join-fanout` | How many matching pairs come from each left row? | multiplicity of matches |
| `outer-preservation` | Which unmatched rows receive a placeholder? | preserved side |
| `postjoin-filter` | Which rows survive the later condition? | selection after matching |
| `repeated-measure` | Which quantity repeats on every matched pair? | risk of double counting |

## Root factorization

```text
join-multiplicity
  := row comparison condition
   x multiplicity of matches
   x preserved side
   x selection after matching
   x risk of double counting
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Matching pairs and retained entities | rows of a combined table | Count matches for each input key, then list keys with no partner. |

## Dependencies and stopping boundary

Record linkage asks whether a pair is genuine. A join can multiply rows even with perfectly correct links.

## Selection procedure

**Worked example** · Ada has two orders and Ben has none. A two-customer file is joined to the order list.

The inner result has two rows, both Ada. A left join has three rows, one for Ben. Count distinct customers separately from orders.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Join diagram | Predict the output grain and expose an offsetting loss. |

## Failure signs

A row-count check passes even though Ben has vanished.

## Cross-references

- [Observation grain and composite keys](observation-grain.md)
- [Record linkage, false links and missed links](record-linkage-quality.md)
- [Record deduplication and the unit to preserve](record-deduplication.md)
- [Primary keys, foreign keys and referential integrity](relational-key.md)

## Sources and provenance

- [PostgreSQL, table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) · www.postgresql.org
- [dplyr, mutating joins and multiple matches](https://dplyr.tidyverse.org/reference/join.html) · dplyr.tidyverse.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
