# Administrative records and their original purpose

Status: candidate anchor entry

## Orientation

An administrative file is created to support an operational process such as registration, payment or case handling. Its records can be useful for statistics when the process and the statistical target align. Changes in rules or recording practice can move a series independently of the underlying phenomenon.

**Which administrative action caused this observation to exist?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `administrative-purpose` | What operational task does the record serve? | reason the organization maintains the file |
| `record-creation-trigger` | Which action creates a row? | event that generates an observation |
| `administrative-coverage` | Who can be missing even when the file is complete? | people or events the process reaches |
| `policy-discontinuity` | When did the process generating records change? | change of rule or recording practice |
| `statistical-reuse-fit` | What evidence connects the two? | relationship between administrative event and analytic target |

## Root factorization

```text
administrative-data-purpose
  := reason the organization maintains the file
   x event that generates an observation
   x people or events the process reaches
   x change of rule or recording practice
   x relationship between administrative event and analytic target
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Application and receipt | events in a service process | Locate the stage that records a request and the different stage that confirms delivery. |

## Dependencies and stopping boundary

Dataset documentation describes what variables contain. Purpose analysis asks why observations enter the system. A complete register can still be a weak proxy for unmet need.

## Selection procedure

**Worked example** · A library begins accepting online requests. Applications rise while deliveries remain unchanged.

Check the new route into the file before interpreting the rise as increased service provision.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Administrative series note | Draw the intake and delivery sequence before interpreting a count. |

## Failure signs

A count of approved applications is published as completed deliveries.

## Cross-references

- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Measurement proxy and construct validity](proxy-construct-validity.md)
- [Public Policy, Program, Service, Regulation, and Implementation](public-policy-program-service-regulation-implementation.md)
- [Data validation rules and exceptions](data-validation-rule.md)

## Sources and provenance

- [Glossary:Administrative data - Statistics Explained - Eurostat](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AAdministrative_data) · ec.europa.eu
- [UK Office for National Statistics, errors in administrative data](https://www.ons.gov.uk/methodology/methodologicalpublications/generalmethodology/onsworkingpaperseries/cataloguingerrorsinadministrativeandalternativedatasourceswhatwhenandhow) · www.ons.gov.uk
- [Statistics Canada, guidelines for ensuring data quality](https://www150.statcan.gc.ca/n1/pub/12-539-x/2019001/ensuring-assurer-eng.htm) · www150.statcan.gc.ca

The example is synthetic. The choice of distinctions and their application are editorial.
