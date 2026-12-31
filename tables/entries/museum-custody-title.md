# Museum custody, loans and transfer of title

Status: candidate anchor entry

## Orientation

A museum can take custody for examination, exhibition or storage without acquiring ownership. A loan records an arrangement for temporary custody. A transfer of title requires its own evidential basis and can be distinct from formal entry into a permanent collection.

**Does a museum's possession of an object establish how it acquired title?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `entry-receipt` | What item did the museum receive and from whom? | acknowledgment that an object arrived |
| `museum-loan` | Under what arrangement is the object held? | terms for temporary custody and return |
| `title-transfer-record` | Which record addresses a change of owner? | documented act purporting to convey ownership |
| `accession-decision` | Which decision admitted the object to the collection? | institutional acceptance into a defined collection |
| `custody-reconciliation` | Do the records refer to the same item and status? | relationship between holding, loan and ownership files |

## Root factorization

```text
museum-custody-title
  := acknowledgment that an object arrived
   x terms for temporary custody and return
   x documented act purporting to convey ownership
   x institutional acceptance into a defined collection
   x relationship between holding, loan and ownership files
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Physical possession and title | a work located in a museum store | Compare the receipt with the loan terms and any separate title instrument. Refer competing claims for appropriate review. |

## Dependencies and stopping boundary

Ownership and possession distinguish rights from holding. The museum account links them to separate documents, object identifiers and institutional acts. A label alone cannot settle a title dispute.

## Selection procedure

**Worked example** · A museum receives three bowls for a temporary display. The sender later donates one by a document identifying only the blue bowl.

Associate the gift record with that item and retain the loan histories for the other two. Verify acceptance and authority separately.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Collections register | Preserve the receipt, custody terms and title evidence as separate records. |

## Failure signs

An accession-like number on a loan object is treated as conclusive evidence of ownership.

## Cross-references

- [Possession, Ownership, Property Interest, Agreement, Contract, Exchange, and Transaction](possession-ownership-property-interest-agreement-contract-exchange-transaction.md)
- [Provenance and historical custody](object-provenance.md)
- [Exhibition history, catalog inclusion and display](art-exhibition-history.md)

## Sources and provenance

- [Collections Trust, acquisition and accessioning](https://collectionstrust.org.uk/wp-content/uploads/2022/10/5-1-EN-02-Acquistion-and-accessioning-print.pdf#page=1) · collectionstrust.org.uk
- [Collections Trust, borrowing objects](https://collectionstrust.org.uk/wp-content/uploads/2017/11/Loans-in-borrowing-objects.pdf#page=1) · collectionstrust.org.uk

The example is synthetic. The choice of distinctions and their application are editorial.
