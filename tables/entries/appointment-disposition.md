# Booked slots, attendance and cancellation

Status: candidate anchor entry

## Orientation

A booking reserves a slot. Later records may show attendance, a cancellation, a missed appointment or an unresolved status. A replacement booking can generate a second record for the same underlying request.

**What became of the booked appointment?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `reserved-appointment` | Which slot was booked? | time allocated to a request |
| `recorded-attendance` | Which bookings became attended encounters? | evidence that the appointment occurred |
| `appointment-cancellation` | Who cancelled and when? | withdrawal of a booking before attendance |
| `missed-appointment` | Which nonattendances meet the chosen rule? | eligible scheduled slot classified as unattended |
| `replacement-booking` | Which record replaced an earlier booking? | successor slot for a continuing request |

## Root factorization

```text
appointment-disposition
  := time allocated to a request
   x evidence that the appointment occurred
   x withdrawal of a booking before attendance
   x eligible scheduled slot classified as unattended
   x successor slot for a continuing request
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A cancellation and a missed visit | an empty slot on the final calendar | Inspect the cancellation time and the status rule before assigning the missed-appointment category. |

## Dependencies and stopping boundary

Service capacity concerns the slots available. Disposition follows what happened to each reservation and how a replacement relates to it.

## Selection procedure

**Worked example** · A Tuesday visit is cancelled on Monday and replaced by a Friday visit that the person attends.

Record one cancellation and one attendance across two bookings. The underlying request led to one encounter.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Appointment extract | Preserve final status and replacement links with each slot. |

## Failure signs

Every booked slot in a past week is counted as a completed visit.

## Cross-references

- [Care, Health Service, Provider, Recipient, Pathway, and Continuity](care-health-service-provider-recipient-pathway-continuity.md)
- [Capacity bottleneck and queue](bottleneck-queue.md)
- [Outpatient visits, people and service lines](outpatient-encounter.md)

## Sources and provenance

- [NHS England Digital, appointment status](https://digital.nhs.uk/data-and-information/data-tools-and-services/data-services/gp-appointments-data/data-quality-guidance-for-general-practices-using-emis-web/appointment-status) · digital.nhs.uk
- [NHS England Digital, appointments in general practice](https://digital.nhs.uk/data-and-information/publications/statistical/appointments-in-general-practice/appointments-in-general-practice-supporting-information) · digital.nhs.uk
- [NHS England, nonattendance in outpatient services](https://www.england.nhs.uk/long-read/reducing-did-not-attends-dnas-in-outpatient-services/) · www.england.nhs.uk
- [Outpatient nonattendance, appointment timing and prior attendance](https://pmc.ncbi.nlm.nih.gov/articles/PMC13838366/) · pmc.ncbi.nlm.nih.gov

The example is synthetic. The choice of distinctions and their application are editorial.
