# Skill, chance, and strategy in play

Status: candidate anchor entry

## Orientation

A game's result can reflect decisions, execution and chance at different stages. A strategy describes how choices respond to information. Skill can affect selection or execution, while unobserved opponent choices can mimic random variation.

**What contributes to differences in outcomes?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `strategic-choice` | Which alternatives can a player distinguish at this point? | decision point and available information |
| `play-strategy` | What would the player do under different observations? | rule for choosing actions across situations |
| `execution-skill` | How consistently is the intended action carried out? | action quality and repeatability |
| `chance-event` | Which transition is resolved by chance? | random mechanism and outcome space |
| `opponent-uncertainty` | What does the opponent know or decide out of view? | unobserved choice or private information |

## Root factorization

```text
skill-chance-strategy
  := decision point and available information
   x rule for choosing actions across situations
   x action quality and repeatability
   x random mechanism and outcome space
   x unobserved choice or private information
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Random draw and hidden choice | surprise to an observer | Change what the observer knows while leaving the mechanism fixed. |

## Dependencies and stopping boundary

Probability covers uncertainty and learning covers skill. This inquiry identifies which mechanisms produce variation within a specific rule set.

## Selection procedure

**Worked example** · A player secretly selects one route. A die then selects the weather. To an opponent both are unknown, but only the weather follows the declared draw.

Identify the choice policy and the chance process separately. Compare repeated plays with matched information before attributing a win to skill.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Score record | Separate strategic choice, execution, chance and private information. |

## Failure signs

One favorable draw is reported as proof of a superior strategy.

## Cross-references

- [Learning, Memory, Attention, Reasoning, and Skill](learning-memory-attention-reasoning-skill.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)

## Sources and provenance

- [Lecture 8: Strategy, Skill, and Chance, Part 1 · Game Design · Comparative Media Studies/Writing · MIT OpenCourseWare](https://ocw.mit.edu/courses/cms-608-game-design-fall-2010/resources/mitcms_608f10lec08_mp4/) · ocw.mit.edu
- [Philosophy of Sport](https://plato.stanford.edu/entries/sport/) · plato.stanford.edu

The example is synthetic. The comparison is an editorial application of the cited material.
