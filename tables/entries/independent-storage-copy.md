# Independent copies of a digital collection

Status: candidate anchor entry

## Orientation

Inventory originals, edits and the information linking them. Keep copies on separately managed storage and at a separate location when loss of a site matters. Retain a recoverable earlier state against accidental deletion. Test that someone can retrieve and open a selection. Synchronization alone can propagate mistakes.

**Where should I keep a large collection of digital photos?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `collection-inventory` | Which originals and related files should survive? | preservation scope |
| `failure-domain` | Which copies could one event destroy together? | shared exposure |
| `independent-copy` | What remains readable after that event? | surviving replica |
| `copy-history` | Can a deletion be reversed after it spreads? | retained earlier state |
| `retrieval-trial` | Can another custodian find and open the copy? | practical recovery |

## Root factorization

```text
independent-storage-copy
  := preservation scope
   x shared exposure
   x surviving replica
   x retained earlier state
   x practical recovery
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Synchronized and independent copies | more than one stored instance | Delete a disposable test file in the working folder. Check what remains recoverable after synchronization. |

## Dependencies and stopping boundary

A preservation master names the object worth keeping. Independence depends on the particular threat, including loss of a device, account or site.

## Selection procedure

**Worked example** · Two folders on a laptop each contain 400 GB of family photos. A portable copy sits in the same bag.

Loss of the bag takes all three. Add a separately located copy with version history. Restore a raw image, its edit instructions and a finished print file.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Storage comparison | Choose locations and retention by testing a plausible loss. |

## Failure signs

An album count includes a cloud thumbnail even though the full original exists only on the laptop.

## Cross-references

- [Access copy and preservation surrogate](preservation-surrogate.md)
- [Reliability, Availability, Maintainability, Resilience, and Recovery](dependability-reliability-availability-resilience.md)
- [Asset life cycles and preservation alternatives](asset-life-cycle-plan.md)
- [File fixity and the reference copy](file-fixity.md)

## Sources and provenance

- [Library of Congress, personal archiving](https://blogs.loc.gov/thesignal/2016/05/how-to-begin-a-personal-archiving-project/) · blogs.loc.gov
- [Digital Preservation Coalition, getting started](https://www.dpconline.org/handbook/getting-started) · www.dpconline.org
- [Digital Preservation Coalition, fixity and checksums](https://www.dpconline.org/handbook/technical-solutions-and-tools/fixity-and-checksums) · www.dpconline.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
