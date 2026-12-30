# Nested drawing references and overlays

Status: candidate anchor entry

## Orientation

A drawing can point to an external file instead of containing its geometry. An attached reference can carry nested references into a further host. An overlay is intended to display in its immediate host without propagating in the same way. Inspect the reference tree, file availability and relative paths on a receiving workstation.

**Why did a background drawing disappear when another team opened the host?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `drawing-host` | Which file is being opened? | current root of the reference tree |
| `reference-mode` | Should the link propagate to another host? | attachment or overlay |
| `nested-path` | Which chain leads to the missing geometry? | dependency through drawings |
| `file-resolution` | Can each required external file be located? | receiver path check |
| `bound-copy` | Has the reference become local content? | binding in a separate deliverable |

## Root factorization

```text
nested-drawing-reference
  := current root of the reference tree
   x attachment or overlay
   x dependency through drawings
   x receiver path check
   x binding in a separate deliverable
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Attached reference and overlay | external geometry appears in the first host | Insert that host as a reference in a second drawing and inspect what propagates. |

## Dependencies and stopping boundary

Binding creates a different dependency arrangement. A plotted PDF can preserve the appearance without carrying editable drawing dependencies.

## Selection procedure

**Worked example** · A base survey appears in a floor plan as an overlay. A site sheet attaches the floor plan and the survey disappears.

Inspect the survey link in the plan. For an editable issue requiring the survey, use an appropriate attachment or direct reference in the issue copy and verify that its file travels too.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Drawing file list | Distinguish a deliberately nonpropagating reference from a missing file. |

## Failure signs

A coordinator repeatedly resends the survey while leaving the nested link as an overlay.

## Cross-references

- [System Composition, Architecture, Capability, Interface, and Dependency](system-composition-dependency.md)
- [Documentary version and revision lineage](document-revision-lineage.md)
- [Persistent identifiers and changing locations](persistent-identifier.md)
- [Monochrome batch plots and page setup overrides](batch-plot-override.md)

## Sources and provenance

- [Autodesk, nesting and overlaying referenced drawings](https://help.autodesk.com/view/ACD/2026//ENU/?guid=GUID-0D7D1315-B58A-4BCD-9953-282FF578B144) · help.autodesk.com
- [Autodesk, binding external references](https://help.autodesk.com/view/ACD/2026/ENU/?guid=GUID-E3039A04-4524-462B-AA27-E5F7DE8C4E9E) · help.autodesk.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
