# Procurement competition and access to bidding

Status: candidate anchor entry

## Orientation

A public call, a shortlist after qualification and a direct invitation offer different paths to a contract. The opportunity to submit an offer, the number submitted and the number evaluated can differ sharply.

**Who could compete for the purchase under the chosen procedure?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `procurement-route` | Is participation open or limited at the outset? | procedure chosen for the purchase |
| `bid-notice` | Who could discover the opportunity in time? | publication to the relevant market |
| `supplier-qualification` | What capability must a firm demonstrate? | conditions for entering the field |
| `invitation-pool` | Which qualified suppliers actually receive invitations? | suppliers asked to make offers |
| `bid-participation` | How many offers reach comparison? | eligible and responsive offers received |

## Root factorization

```text
procurement-competition
  := procedure chosen for the purchase
   x publication to the relevant market
   x conditions for entering the field
   x suppliers asked to make offers
   x eligible and responsive offers received
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Competitive opportunity and realized participation | entry into a purchasing process | Reconstruct the invitation and qualification path before interpreting the bid count. |

## Dependencies and stopping boundary

Market competition describes rivalry among sellers. This entry asks which firms could enter a specific procedure. The number of offers cannot establish independent pricing.

## Selection procedure

**Worked example** · A city advertises a furniture purchase widely. Five suppliers download the documents and one submits on time.

Record one timely offer and an advertised route. Downloading the file does not create a bid.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Tender register | Distinguish an open procedure with one response from a single invitation. |

## Failure signs

An auditor labels every purchase with one offer a direct award.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Public Policy, Program, Service, Regulation, and Implementation](public-policy-program-service-regulation-implementation.md)
- [Accessibility and effective access](effective-access.md)
- [Tender award criteria and scoring weights](tender-award-criteria.md)

## Sources and provenance

- [Procurement Regulations for IPF Borrowers](https://thedocs.worldbank.org/en/doc/c84273d1b230aeb2b0b8134de5dc8cd7-0290012025/original/Procurement-Regulations-7th-Edition-Sep-2025.pdf#page=57) · thedocs.worldbank.org
- [Guidance: Assessing Competitive Tenders (HTML)](https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/assessing-competitive-tenders-html) · www.gov.uk
- [EU public procurement directive 2014/24, award criteria and life-cycle costing](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02014L0024-20240101) · eur-lex.europa.eu

The example is synthetic. The choice of distinctions and their application are editorial.
