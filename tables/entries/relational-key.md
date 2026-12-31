# Primary keys, foreign keys and referential integrity

Status: candidate anchor entry

## Orientation

A primary key identifies one row in its table and cannot be null. A foreign key requires the specified reference to match an eligible key in the target under the declared null rules. Several child rows may point to one parent unless another constraint limits them. A composite key uses the full tuple.

**Can several orders point to the same customer?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `row-identifier` | Which columns jointly identify a row? | unique non-null primary key |
| `reference-target` | Which table and columns does the child cite? | referenced key |
| `foreign-key-match` | Does each required reference have a target? | referential integrity check |
| `key-multiplicity` | How often may a parent be referenced? | permitted child count |
| `null-reference` | When may a link be absent? | nullability and match convention |

## Root factorization

```text
relational-key
  := unique non-null primary key
   x referenced key
   x referential integrity check
   x permitted child count
   x nullability and match convention
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Primary key and foreign key | values that connect records | Test uniqueness on the identifying side. Then test existence on the referencing side. |

## Dependencies and stopping boundary

A matching key cannot prove that the order belongs to the right human. That needs evidence about identifier assignment.

## Selection procedure

**Worked example** · Two order rows have different order numbers but both cite customer 42.

Check that customer 42 exists once and the order numbers are distinct. Repeating 42 in this child column is legitimate.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Schema diagram | Locate which side of the link needs uniqueness. |

## Failure signs

A migration keeps only one order per customer to avoid repeating a foreign key.

## Cross-references

- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Observation grain and composite keys](observation-grain.md)
- [Data validation rules and exceptions](data-validation-rule.md)
- [Join multiplicity and unmatched rows](join-multiplicity.md)

## Sources and provenance

- [W3C, model for tabular data](https://www.w3.org/TR/tabular-data-model/) · www.w3.org
- [PostgreSQL, constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · www.postgresql.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
