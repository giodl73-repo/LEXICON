# Regenerative braking and energy returned to storage

Status: candidate anchor entry

## Orientation

A traction machine can act as a generator during deceleration. Part of the vehicle’s mechanical energy then passes through the electrical drive to storage. Battery acceptance, temperature, state of charge, conversion losses and friction braking affect the recovered amount. Confirm the direction of actual energy flow at the chosen boundary.

**Does slowing an electric vehicle always recharge its battery?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `deceleration-event` | During which interval did speed fall? | braking window |
| `generator-mode` | Did the drive convert motion to electrical output? | machine operating mode |
| `charge-acceptance` | Could the storage system accept the input then? | available charging capability |
| `friction-share` | What part of the braking occurred through friction? | dissipative route |
| `recovered-energy` | How much energy entered storage over the event? | integrated battery inflow |

## Root factorization

```text
regenerative-braking
  := braking window
   x machine operating mode
   x available charging capability
   x dissipative route
   x integrated battery inflow
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Regenerative torque and recovered charge | the vehicle slows | Trace the electrical output through conversion to the battery. A fall in speed alone does not quantify storage. |

## Dependencies and stopping boundary

This accounting does not establish stopping performance. Operating limits and controls differ among vehicles.

## Selection procedure

**Worked example** · A dynamometer records a 40-kilojoule fall in mechanical energy during a test. A battery meter records 25 kilojoules entering the pack.

Credit the measured 25 at that boundary. Investigate the balance across other loads, friction and conversion before attributing all of it to one loss.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Efficiency claim | Identify which part of a slowdown actually becomes a storage input. |

## Failure signs

The report counts every joule lost from vehicle motion as battery recharge.

## Cross-references

- [Work, Energy, and Power](work-energy-power.md)
- [Storage power, usable energy and discharge duration](storage-discharge-duration.md)
- [Round-trip efficiency of energy storage](storage-round-trip-efficiency.md)
- [Electric mileage, range and charging losses](vehicle-energy-intensity.md)

## Sources and provenance

- [Department of Energy, electric vehicle energy flows](https://www.energy.gov/cmei/vehicles/articles/fotw-1360-sept-16-2024-typical-ev-87-91-efficient-compared-30-conventional) · www.energy.gov
- [Tesla Model Y manual, regenerative braking conditions](https://service.tesla.com/docs/Public/OwnersManual/modely/en_us/GUID-3DFFB071-C0F6-474D-8A45-17BE1A006365.html) · service.tesla.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
