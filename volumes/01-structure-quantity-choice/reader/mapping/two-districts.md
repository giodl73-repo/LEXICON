# Converting GeoJSON to TopoJSON

With the topojson-server command-line tools installed, run `geo2topo districts=districts.geojson -o districts.topojson` in the input folder. This converts the GeoJSON features into a TopoJSON topology with an object named districts. Keep the input file and choose a new output name.

## Check a shared edge

Imagine two unit squares sharing a vertical boundary. With matching vertices along that edge, the topology can store a single arc and refer to it in opposite directions. Check the object name, feature count and identifying properties. Simply changing the filename extension would leave the representation untouched.

## Read it back

With topojson-client installed, run `topo2geo -i districts.topojson districts=returned.geojson`. Compare the district names, rings and their shared edge with the input. A ring can start at a different corner and still trace the same boundary. If you choose to quantize coordinates, decide in advance what positional change is acceptable.

## Change one thing

The two district outlines are a little apart where you expected a common edge. Will conversion alone decide which line is correct?

No. The two lines are different inputs. Reconcile the geometry under an explicit tolerance and check for gaps before relying on a shared arc.

## Follow the Tables

- [GeoJSON coordinates and shared TopoJSON arcs](../../../../tables/entries/shared-arc-topology.md) · `arc-reference`
- [GeoJSON coordinates and shared TopoJSON arcs](../../../../tables/entries/shared-arc-topology.md) · `arc-direction`
- [GeoJSON coordinates and shared TopoJSON arcs](../../../../tables/entries/shared-arc-topology.md) · `roundtrip-shape`
- [Will one edit update the river in both district rings?](../../../../guides/atlas/try-the-map-exception.md#river-arc)

## Sources

- [TopoJSON server · geo2topo command](https://github.com/topojson/topojson-server/blob/master/README.md)
- [TopoJSON client · topo2geo command](https://github.com/topojson/topojson-client)
- [TopoJSON specification](https://github.com/topojson/topojson-specification/blob/master/README.md)
