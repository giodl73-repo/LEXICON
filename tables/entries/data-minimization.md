# Data minimization and the stated purpose

Status: candidate anchor entry

## Orientation

Data minimization asks whether information is adequate and relevant for a defined purpose and limited to what that purpose requires. Consider both the fields collected and their precision. Revisit the need when a new use is proposed.

**Which information is needed to carry out the stated purpose?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `collection-purpose` | What task will be performed? | activity the information supports |
| `field-necessity` | What would fail without this field? | relationship between an item and that task |
| `data-granularity` | Would a broader category suffice? | level of detail retained for the purpose |
| `minimization-review` | When was continued need last examined? | reassessment of need as purposes change |
| `adequacy-constraint` | Would removing the item prevent the intended work? | minimum information needed for useful results |

## Root factorization

```text
data-minimization
  := activity the information supports
   x relationship between an item and that task
   x level of detail retained for the purpose
   x reassessment of need as purposes change
   x minimum information needed for useful results
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Minimization and retention | limits on handling information | Check the necessity of the content separately from the duration of storage. |

## Dependencies and stopping boundary

Privacy concerns how information about people is handled. Minimization evaluates the extent of collection or use for a purpose. It leaves other safeguards and obligations open.

## Selection procedure

**Worked example** · A museum needs visitor counts by age band for planning. The planning table also stores exact dates of birth.

If bands alone serve the specified task, retain the bands in that table and omit the exact dates.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Form design review | Write a purpose for each field and test whether a less detailed value would serve. |

## Failure signs

An inherited form collects precise information because an older form contained the same boxes.

## Cross-references

- [Privacy, Confidentiality, Secrecy, Anonymity, and Disclosure](privacy-confidentiality-secrecy-anonymity-disclosure.md)
- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Records schedules, retention and disposition](records-disposition.md)
- [Statistical disclosure control and useful outputs](statistical-disclosure-control.md)

## Sources and provenance

- [UK Information Commissioner's Office, data minimisation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/?reqp=1) · ico.org.uk
- [European Data Protection Board, data protection basics](https://www.edpb.europa.eu/sme/learn-the-basics/data-protection-basics_en) · www.edpb.europa.eu

The example is synthetic. The choice of distinctions and their application are editorial.
