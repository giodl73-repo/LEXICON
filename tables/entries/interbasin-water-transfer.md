# Interbasin transfers and service territories

Status: candidate anchor entry

## Orientation

An interbasin transfer moves water across a drainage boundary. The source basin records an export, and the receiving basin accounts for an import. A single municipal account can hide both if it serves land on either side. Returns can reach a third place.

**Where should a transfer be counted when one utility serves two drainage basins?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `donor-basin` | Where was the transferred volume withdrawn? | drainage region supplying the transferred water |
| `recipient-basin` | Where does the imported supply enter use? | drainage region receiving the import |
| `basin-service-overlap` | Which part of the utility's territory belongs in this basin account? | service territory partitioned by drainage region |
| `interbasin-transfer` | What import or export crosses the basin boundary? | direction and quantity moved across the divide |
| `return-destination` | Which basin should receive credit for the return? | receiving region of a later return flow |

## Root factorization

```text
interbasin-water-transfer
  := drainage region supplying the transferred water
   x drainage region receiving the import
   x service territory partitioned by drainage region
   x direction and quantity moved across the divide
   x receiving region of a later return flow
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An internal utility movement and a basin import | a single transfer between parts of a network | Overlay the service territory with drainage boundaries. A movement inside one utility can cross from one basin to another. |

## Dependencies and stopping boundary

Drainage area follows natural surface flow to an outlet. A transfer account takes those areas as given and follows engineered movements and returns across them. A customer address alone cannot establish the source.

## Selection procedure

**Worked example** · A town spans a ridge. Its eastern neighborhoods receive water brought from the west through a transfer link.

Keep the natural divide in the surface drainage map. Add the transfer explicitly to a water-use account.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Utility territory map | Draw arrows for supply and return flows across the existing drainage boundaries. |

## Failure signs

A transfer disappears from both basin accounts because the sending and receiving customers share a utility.

## Cross-references

- [Region and regionalization](regionalization.md)
- [Spatial accessibility and catchment](spatial-catchment.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Drainage divides and contributing area](drainage-area.md)

## Sources and provenance

- [USGS, water use and transfers in the Colorado River Basin](https://pubs.usgs.gov/sir/2018/5049/sir20185049.pdf#page=27) · pubs.usgs.gov
- [USGS, water use glossary and interbasin transfers](https://pubs.usgs.gov/chapter11/chapter11M.html) · pubs.usgs.gov
- [Watersheds and Drainage Basins — U.S. Geological Survey](https://www.usgs.gov/water-science-school/science/watersheds-and-drainage-basins) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
