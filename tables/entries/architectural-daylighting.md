# Daylight distribution and visual comfort

Status: candidate anchor entry

## Orientation

Daylighting uses openings, orientation, shading and interior surfaces to distribute light. A bright window can coexist with a dim work area or uncomfortable contrasts. The task locations and occupied hours determine what the design claim covers.

**Which parts of the room receive useful daylight during occupancy?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `daylight-aperture` | Where can daylight enter the design? | opening position, size and orientation |
| `daylight-penetration` | Which areas receive daylight beyond the perimeter? | depth and pattern of light across the room |
| `task-illumination` | What reaches the actual work plane? | light on surfaces used for an activity |
| `glare-exposure` | Which views could create uncomfortable contrast? | bright sources in an occupant's field of view |
| `occupied-daylight-period` | When is useful daylight available during occupancy? | hours and seasons represented in the design study |

## Root factorization

```text
architectural-daylighting
  := opening position, size and orientation
   x depth and pattern of light across the room
   x light on surfaces used for an activity
   x bright sources in an occupant's field of view
   x hours and seasons represented in the design study
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A bright facade and a well-lit reading room | visible daylight at the building | Check the reading surfaces and viewing directions across occupied hours. |

## Dependencies and stopping boundary

A drawing represents the proposed space. A daylight claim adds the illumination pattern and the activities that need it. A single rendering cannot establish annual performance.

## Selection procedure

**Worked example** · A reading room has tall south-facing windows. A noon image shows bright front desks and shaded back tables.

Map the work surfaces at several occupied times and inspect glare from the seats before describing room-wide performance.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Daylight rendering | Locate the eye positions, work surfaces and hours the image represents. |

## Failure signs

A sunlit entrance is used as evidence of comfortable daylight throughout a deep floor plan.

## Cross-references

- [Drawing, model, and built realization](architectural-representation.md)
- [Typology and architectural precedent](architectural-typology.md)
- [Building energy use intensity and floor area](building-energy-intensity.md)

## Sources and provenance

- [US Department of Energy, lighting and daylighting](https://www.energy.gov/cmei/buildings/zeb-technologies-lighting-daylighting) · www.energy.gov
- [US Department of Energy, building envelope and architectural considerations](https://www.energy.gov/cmei/buildings/zeb-technologies-building-envelope-architectural-considerations) · www.energy.gov

The example is synthetic. The choice of distinctions and their application are editorial.
