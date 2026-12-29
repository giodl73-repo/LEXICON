# Reference material and certified property value

Status: candidate anchor entry

## Orientation

A reference material is sufficiently homogeneous and stable for a specified use. Certification attaches a documented value, uncertainty and traceability to a particular property. A single specimen can have other properties described only for information.

**Which property of this material has a certified value?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `reference-material-identity` | Which lot supplied the portion in use? | material lot and specimen identity |
| `material-homogeneity` | Do portions agree closely enough for the purpose? | variation across portions |
| `material-stability` | Does the value still apply after storage? | storage conditions and validity period |
| `certified-property` | Which property does the certificate cover? | named property and stated basis |
| `informative-property-value` | Which figures have supporting information only? | additional descriptive data |

## Root factorization

```text
reference-material
  := material lot and specimen identity
   x variation across portions
   x storage conditions and validity period
   x named property and stated basis
   x additional descriptive data
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Certified value and accompanying information | numbers on the same sheet | Look for the named property in the certificate's scope and check its uncertainty and traceability statements. |

## Dependencies and stopping boundary

Classification describes what the substance is. Certification concerns a property of a specified material under stated conditions. Suitability for a new matrix needs a separate assessment.

## Selection procedure

**Worked example** · A glass reference lists refractive index in its certified table and density in an information note.

Use the refractive index within the listed conditions. Find separate evidence for a density standard.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Material data sheet | Select the property and lot before transferring a stated value. |

## Failure signs

A reader carries the word certified across every column of a supplier's sheet.

## Cross-references

- [Chemical Entity, Substance, Compound Class, Mixture, and Solution](chemical-substance-classification.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Check standard and measurement process control](check-standard.md)

## Sources and provenance

- [JCGM VIM 5.13, Reference material](https://jcgm.bipm.org/vim/en/5.13.html) · jcgm.bipm.org
- [JCGM VIM 5.14, Certified reference material](https://jcgm.bipm.org/vim/en/5.14.html) · jcgm.bipm.org

The example is synthetic. The choice of distinctions and their application are editorial.
