# Educational credential and qualification

Status: candidate anchor entry

## Orientation

A credential records an assertion by an issuer. A qualification can represent completion of a defined set of learning outcomes. Whether another body recognizes the award for a particular purpose depends on its criteria.

**What does a credential attest to?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `awarding-body` | Who stands behind the document? | issuer and authority |
| `learning-attainment` | Which abilities have been assessed? | assessed outcomes and level |
| `educational-credential` | What document or record attests to achievement? | award identifier and holder |
| `qualification-framework` | Under which framework is the award described? | level and comparison descriptors |
| `recognition-decision` | Which form of acceptance has actually been granted? | receiving body and purpose |

## Root factorization

```text
educational-credentials
  := issuer and authority
   x assessed outcomes and level
   x award identifier and holder
   x level and comparison descriptors
   x receiving body and purpose
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Award validity and recognition | evidence of study | Verify the credential and ask a separate question about its acceptance for this purpose. |

## Dependencies and stopping boundary

Assessment describes evidence of learning and accreditation concerns recognized assurance. This entry links the award to a receiving body's specific recognition decision.

## Selection procedure

**Worked example** · A college accepts a certificate for entry into a course but awards no credit for a required practicum.

Record the admitting body's purpose and the evidence about practical assessment before inferring transferable credit.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Transcript | State the receiving body's decision and the use for which it applies. |

## Failure signs

Recognition for admission is presented as a credit award.

## Cross-references

- [Education, Instruction, Curriculum, Learning Objective, and Educational Assessment](education-instruction-curriculum-learning-objective-educational-assessment.md)
- [Assurance, Assessment, Audit, Certification, and Accreditation](assurance-assessment-audit-certification.md)

## Sources and provenance

- [What you need to know about qualifications recognition · UNESCO](https://www.unesco.org/en/articles/what-you-need-know-about-qualifications-recognition) · unesco.org
- [TVETipedia Glossary](https://connect.unevoc.unesco.org/home/glossaire%2Btvetipedia/lang%3Den/show%3Dterm/lang%3Den/term%3DRecognition%2Bof%2Blearning%2Boutcomes) · connect.unevoc.unesco.org

The example is synthetic. The comparison is an editorial application of the cited material.
