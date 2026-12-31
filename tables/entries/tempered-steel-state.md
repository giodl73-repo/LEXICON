# Hardening, tempering and the condition of a steel

Status: candidate anchor entry

## Orientation

Composition alone does not fix the steel’s microstructure. In suitable steels rapid cooling from an appropriate state can form hard martensite. Subsequent tempering changes that structure and can change hardness and toughness. The result depends on alloy and thermal history. A specimen from a different condition can give a misleading comparison.

**Why can two parts of the same steel grade have different hardness?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `steel-grade` | Which composition or grade is identified? | material designation |
| `hardening-history` | What structure did the earlier thermal cycle produce? | starting metallurgical state |
| `temper-history` | What later treatment altered that state? | subsequent thermal history |
| `hardness-location` | Was the surface or the interior tested? | sample region |
| `toughness-evidence` | Which test addresses resistance to fracture or energy absorption? | independent property evidence |

## Root factorization

```text
tempered-steel-state
  := material designation
   x starting metallurgical state
   x subsequent thermal history
   x sample region
   x independent property evidence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Hardness and toughness after treatment | both depend on the condition of the steel | Identify what the test actually measures. Resistance to indentation cannot by itself establish energy absorbed in fracture. |

## Dependencies and stopping boundary

Treatment descriptions support interpretation of recorded data. Select actual processing conditions from a qualified specification for the grade and section.

## Selection procedure

**Worked example** · Two reports name the same alloy. One measures the surface after hardening. The other measures the center after hardening and tempering.

Match treatment and sampling depth before attributing a difference to a measurement error. Seek a separate toughness result if that is the question.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Alloy designation | Reconstruct the material condition behind a property comparison. |

## Failure signs

The highest hardness number is taken as proof of the greatest toughness.

## Cross-references

- [Ductility, tensile toughness and fracture resistance](ductility-and-toughness.md)
- [Yield strength and ultimate tensile strength](yield-and-ultimate-strength.md)
- [Material, Object, Artifact, Tool, and Manufacturing Process](material-object-artifact-tool-manufacturing-process.md)
- [The heat-affected zone beside a weld](heat-affected-zone.md)

## Sources and provenance

- [Naval Academy, metals and alloys](https://www.usna.edu/NAOE/_files/documents/Courses/EN380/Course_Notes/Ch08_Metals_and_Alloys.pdf) · www.usna.edu
- [Cambridge, tempered martensite](https://www.phase-trans.msm.cam.ac.uk/2004/Tempered.Martensite/tempered.martensite.html) · www.phase-trans.msm.cam.ac.uk

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
