# The heat-affected zone beside a weld

Status: candidate anchor entry

## Orientation

Heat can change the microstructure of adjacent base material without melting it. The heat-affected zone lies outside the fusion zone and can contain several regions with different thermal histories. Locate a test relative to the fusion boundary and compare it with unaffected parent material of the same original condition.

**Can material beside a weld change without melting?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `fusion-boundary` | Where did local melting end? | edge of the melted region |
| `thermal-excursion` | Which unmelted material experienced a consequential heating cycle? | heat history near the joint |
| `zone-identification` | Does the sampled spot belong to weld metal, altered parent or unaffected parent? | metallurgical region |
| `parent-baseline` | What was the initial state of the base material? | control region |
| `property-traverse` | How do results vary along a path across the joint? | spatial pattern of test values |

## Root factorization

```text
heat-affected-zone
  := edge of the melted region
   x heat history near the joint
   x metallurgical region
   x control region
   x spatial pattern of test values
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Fusion zone and heat-affected zone | both experienced the welding thermal cycle | Inspect whether the sampled region melted or retained solid material while its structure changed. |

## Dependencies and stopping boundary

A change in hardness alone does not identify a crack or establish a mechanism of failure. Use the section map and suitable metallurgical evidence.

## Selection procedure

**Worked example** · An indentation line records low hardness just outside the visible weld bead.

Find the fusion boundary on the prepared section and compare with remote base metal. The edge of the surface bead need not locate the boundary at test depth.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Weld diagram | Assign a measurement to a region using evidence about melting and thermal history. |

## Failure signs

A low reading near the bead is reported as a property of the filler metal without locating the indent.

## Cross-references

- [Ductility, tensile toughness and fracture resistance](ductility-and-toughness.md)
- [Cyclic loading and fatigue damage](fatigue-loading.md)
- [Material, Object, Artifact, Tool, and Manufacturing Process](material-object-artifact-tool-manufacturing-process.md)
- [Hardening, tempering and the condition of a steel](tempered-steel-state.md)

## Sources and provenance

- [TWI, the heat-affected zone](https://www.twi-global.com/technical-knowledge/faqs/what-is-the-heat-affected-zone) · www.twi-global.com
- [Kaunas University of Technology, changes near welds](https://epubl.ktu.edu/object/elaba%3A8662155/8662155.pdf) · epubl.ktu.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
