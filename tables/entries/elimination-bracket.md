# Elimination brackets and possible encounters

Status: candidate anchor entry

## Orientation

A single-elimination bracket links each contest to a later slot. Two entrants can meet at the first contest common to their paths if both reach it. A bye moves an entrant forward without a played win. Reseeding changes the path.

**Can two entrants meet before the final?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `bracket-slot` | Where does each entrant start? | initial position in the draw |
| `advance-rule` | How are later opponents assigned? | fixed path or reseeded pairing |
| `bracket-bye` | Which slot advances without a contest? | unopposed progression |
| `meeting-node` | Where do the two paths first join? | earliest shared contest |
| `path-condition` | What must happen to reach that contest? | prior results needed on both paths |

## Root factorization

```text
elimination-bracket
  := initial position in the draw
   x fixed path or reseeded pairing
   x unopposed progression
   x earliest shared contest
   x prior results needed on both paths
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Possible match and scheduled match | a common later slot | List the prior results required for each entrant to reach it. |

## Dependencies and stopping boundary

A tournament draw limits possible opponents. Predicting who will win requires separate evidence. A reseeded event needs a new pairing rule at every redraw.

## Selection procedure

**Worked example** · Two players start in opposite halves of a fixed draw. One has a bye in round one.

The bye saves a match but leaves the final as their first possible meeting.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Entry list | Trace the first shared slot independently of the likely results. |

## Failure signs

A bye is counted as a victory over an opponent.

## Cross-references

- [Game rule and play convention](game-convention.md)
- [Skill, chance, and strategy in play](skill-chance-strategy.md)
- [Assumption, Condition, Scenario, Case, and Feasibility](scenario-assumption-condition-case.md)
- [Game points and match points](game-scoring.md)

## Sources and provenance

- [Tournament draws and outcomes, Stanford](https://theory.stanford.edu/~virgi/tournament3.pdf#page=1) · theory.stanford.edu
- [Who can win a single-elimination tournament?](https://www.cs.cornell.edu/~mpkim/pubs/siam2017-tournaments.pdf#page=1) · www.cs.cornell.edu
- [MIT tournament procedure](https://ocw.mit.edu/ans7870/6/6.370/contestants/procedure.htm) · ocw.mit.edu

The example is synthetic. The choice of distinctions and their application are editorial.
