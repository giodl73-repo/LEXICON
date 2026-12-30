# A trip and a route in Google Transit

In the GTFS schedule model used by Google Transit, a route groups trips that riders recognize as one service, such as the number 6 bus. A trip describes a run visiting a sequence of stops. It carries a route identifier and a service identifier. The service calendar says on which dates it operates.

## Follow the identifiers

Imagine route R6 has outbound trips T10 and T11. Both rows in trips.txt refer to R6 in routes.txt. Rows in stop_times.txt use T10 or T11 to attach the stops in order and, for this example, departures at 08:00 or 08:20. One route can have many trips and can include both directions.

## Count a day

Suppose T10 runs on weekdays and T11 only on school days. Two rows do not guarantee two departures on a holiday. Check the calendar and its exceptions. A passenger changing buses may also use more than one trip to complete a single journey.

## Change one thing

If T10 runs on five weekdays, does it need five distinct trip identifiers?

A single scheduled pattern can recur on the dates of its service. Identify an individual occurrence with the service date as well.

## Follow the Tables

- [Transit headway and service regularity](../../../../tables/entries/transit-headway.md) · `scheduled-headway`
- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `route`
- [Identity, Namespace, Naming, Classification, and Versioning](../../../../tables/entries/identity-naming-classification-versioning.md) · `identifier`
- [Did the evening branch create a feasible trip for night-shift workers?](../../../../guides/atlas/follow-service-reach.md#last-return)

## Sources

- [GTFS · How the schedule files fit together](https://gtfs.org/getting-started/create/)
- [Google Transit · GTFS schedule reference](https://developers.google.com/transit/gtfs/reference/)
