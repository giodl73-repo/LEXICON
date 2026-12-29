# Game points and match points

Status: candidate anchor entry

## Orientation

A match can contain several games. Counting match wins credits a narrow victory and a sweep equally under some formats. Counting individual games can reverse the order. Draw and tie rules belong to the chosen competition.

**How can a team win more games and still lose in the standings?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `scoring-unit` | What receives the primary credit? | game or match as the scoring unit |
| `result-weight` | How much does each result earn? | points for a win, draw or loss |
| `match-grouping` | Which games contribute to one match? | partition into team encounters |
| `score-ledger` | What results are available to add? | record of completed encounters |
| `tie-procedure` | What separates equal totals? | ordered secondary comparison |

## Root factorization

```text
game-scoring
  := game or match as the scoring unit
   x points for a win, draw or loss
   x partition into team encounters
   x record of completed encounters
   x ordered secondary comparison
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Game total and match total | points from the same encounters | Aggregate inside each match before counting match wins. |

## Dependencies and stopping boundary

Game conventions define permissible play. A standings rule adds another layer. No point system by itself measures ability.

## Selection procedure

**Worked example** · A team wins one match by four games to zero and loses two by one to three.

That gives six game wins but only one match win. State the scoring unit alongside either total.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| League table | Recover both possible orders from the underlying returns. |

## Failure signs

A large margin in one encounter is automatically carried into match points.

## Cross-references

- [Game rule and play convention](game-convention.md)
- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Scoring rubrics and level descriptions](scoring-rubric.md)
- [Elimination brackets and possible encounters](elimination-bracket.md)

## Sources and provenance

- [FIDE Arbiters’ Manual, team scores](https://arbiters.fide.com/wp-content/uploads/Publications/Manual/Arbiters_Manual_2025.pdf#page=351) · arbiters.fide.com
- [FIDE Laws of Chess, scoring](https://handbook.fide.com/chapter/E012023) · handbook.fide.com
- [Chess Olympiad competition regulations, 2024](https://handbook.fide.com/files/handbook/Olympiad2024.pdf#page=4) · handbook.fide.com

The example is synthetic. The choice of distinctions and their application are editorial.
