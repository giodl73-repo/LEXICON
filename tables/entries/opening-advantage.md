# Opening advantage and assignment of the first move

Status: candidate anchor entry

## Orientation

A first-move comparison separates the starting role from the players assigned to it. An observed win share can reflect player strength, opponent selection or a particular ruleset. A paired design can keep some of those differences fixed.

**Does a high win rate for the starting side establish a first-move advantage?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `move-assignment` | Who started each game? | allocation of the opening move |
| `opponent-pair` | Which players are being compared? | set of matched opponents |
| `return-game` | Did the same pair exchange roles? | opportunity to observe each side |
| `opening-outcome` | How were draws handled? | scoring basis for the first player |
| `opening-effect` | Which other differences remain? | limits on attributing a contrast to order |

## Root factorization

```text
opening-advantage
  := allocation of the opening move
   x set of matched opponents
   x opportunity to observe each side
   x scoring basis for the first player
   x limits on attributing a contrast to order
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Starting-side results and starting advantage | more wins in one role | Check how the role was assigned and which alternatives survive the comparison. |

## Dependencies and stopping boundary

Strategic choice can change with role. Swapping sides may leave learning and fatigue. A sample difference cannot establish a forced win.

## Selection procedure

**Worked example** · The stronger seed starts every game and wins eight of ten.

Report the first-player record. Seek games with the same opponents and switched roles before isolating order.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Win percentage | Expose the assignment behind a role comparison. |

## Failure signs

The winner's identity disappears from the analysis as soon as the first turn is known.

## Cross-references

- [Skill, chance, and strategy in play](skill-chance-strategy.md)
- [Experimental manipulation and observational comparison](experimental-comparison.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Game points and match points](game-scoring.md)

## Sources and provenance

- [Move-by-move dynamics of advantage in chess, research manuscript](https://arxiv.org/abs/1212.2787) · arxiv.org
- [Quantifying human performance in chess](https://arxiv.org/abs/2207.07780) · arxiv.org
- [FIDE, pairing and color assignments](https://handbook.fide.com/chapter/C040403202602) · handbook.fide.com

The example is synthetic. The choice of distinctions and their application are editorial.
