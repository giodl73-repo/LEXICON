# A non-noded intersection in PostGIS

For a PostGIS non-noded intersection error, isolate a failing pair of features and check each geometry with `ST_IsValidReason(geom)`. An invalid polygon may need `ST_MakeValid` on a copy. For linework that must be split where lines cross, `ST_Node` on the combined linework creates endpoints at intersections. These operations solve different problems.

## Choose the unit of repair

For two lines in one coordinate system, inspect `ST_Node(ST_Collect(a.geom, b.geom))` on the selected pair. A line processed on its own cannot acquire a node from an unseen neighbor. Check attributes separately because the resulting linework can be dissolved and reordered.

## A valid input can still fail

Near-coincident coordinates can cause precision difficulties in an overlay. Record the failing operation, coordinate system and software versions. If using a common precision grid, justify its scale against source accuracy and check what collapses. After any repair, compare geometry types, counts, extents and area where appropriate, then repeat the original overlay.

## Change one thing

An overpass and a road cross in plan. Does splitting both lines establish a road junction?

No. The new endpoints document a planar crossing. Network connectivity needs height or junction information. Preserve the original features for that decision.

## Follow the Tables

- [Noding a crossing in linework](../../../../tables/entries/planar-noding.md) · `interior-crossing`
- [Noding a crossing in linework](../../../../tables/entries/planar-noding.md) · `split-endpoint`
- [Noding a crossing in linework](../../../../tables/entries/planar-noding.md) · `precision-grid`
- [Is this X ready for a planar face builder?](../../../../guides/atlas/try-the-map-exception.md#plot-crossing)

## Sources

- [PostGIS · ST_IsValidReason](https://postgis.net/docs/ST_IsValidReason.html)
- [PostGIS · ST_MakeValid](https://postgis.net/docs/ST_MakeValid.html)
- [PostGIS, ST Node](https://postgis.net/docs/ST_Node.html)
- [PostGIS · ST_UnaryUnion and precision](https://postgis.net/docs/ST_UnaryUnion.html)
