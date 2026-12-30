# File fixity and the reference copy

Status: candidate anchor entry

## Orientation

Record an integrity value when accepting a known file and preserve the record with the object identifier, date and method. Recompute with the same method after transfer or storage. A mismatch calls for investigation. A match supports bit continuity with the recorded baseline and says little about whether that baseline was correct.

**How can I tell whether a file changed in storage?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `fixity-object` | Which exact file or package was measured? | byte scope |
| `fixity-baseline` | Which trusted earlier value is retained? | reference measurement |
| `fixity-method` | Which procedure produced the recorded value? | repeatable check |
| `fixity-comparison` | Does the new measurement match the old one? | comparison result |
| `repair-source` | Which independent copy can replace a damaged file? | verified recovery candidate |

## Root factorization

```text
file-fixity
  := byte scope
   x reference measurement
   x repeatable check
   x comparison result
   x verified recovery candidate
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Fixity and authenticity | confidence in a preserved object | Ask when the baseline was established and who identified the file at that moment. |

## Dependencies and stopping boundary

Custody evidence supports identity. File comparison checks continuity since a recorded point. A format migration needs its own new baseline.

## Selection procedure

**Worked example** · A scanned map opens normally, but its current integrity value differs from the intake register.

Check the file identifier and method. Compare another replica with the original register before replacing anything. An intentional metadata edit can change bytes too.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Integrity report | Separate evidence of change from an explanation of its cause. |

## Failure signs

The team makes a new baseline after a loss and claims it proves the earlier file survived.

## Cross-references

- [Access copy and preservation surrogate](preservation-surrogate.md)
- [Archive custody and archival provenance](archival-provenance.md)
- [Data citation, versions and subsets](data-version-citation.md)
- [Independent copies of a digital collection](independent-storage-copy.md)

## Sources and provenance

- [Digital Preservation Coalition, fixity and checksums](https://www.dpconline.org/handbook/technical-solutions-and-tools/fixity-and-checksums) · www.dpconline.org
- [NDSA, report on fixity practices](https://ndsa.org/documents/Report_2017NDSAFixitySurvery.pdf) · ndsa.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
