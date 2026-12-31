# Characteristic length in a Reynolds number

A Reynolds number compares inertial and viscous effects using a selected speed and length. Multiply speed by characteristic length and divide by kinematic viscosity. The correct length comes from the flow geometry and the definition used by the correlation or model you intend to apply.

## Inside a duct

For flow through a full round pipe, a common pair is mean speed and internal diameter. For many noncircular duct correlations use hydraulic diameter, four times the flow area divided by the wetted perimeter. A full rectangular duct 2 by 1 in the same length units has area 2, perimeter 6 and hydraulic diameter 8/6.

## Along a surface

For a local boundary-layer calculation on a flat plate, the distance from the leading edge to the observation point often supplies the length. A correlation averaged over the plate may use its full streamwise length. A cylinder in crossflow commonly uses its diameter. Mixing the length from one convention with the threshold from another changes the prediction.

## Change one thing

A long pipe is doubled in length with diameter, liquid and mean speed unchanged. Does its diameter-based Reynolds number double?

It stays the same. The distance over which frictional losses accumulate has changed, which matters to a separate pressure-drop calculation.

## Follow the Tables

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](../../../../tables/entries/geometric-reference-structure.md) · `length`
- [Matter and Load Measure](../../../../tables/entries/matter-load-measure.md) · `mass-density`
- [Motion Measure](../../../../tables/entries/motion-measure.md) · `speed`
- [Do the panel measurements support comparison of mean heat flux?](../../../../guides/atlas/compare-building-performance.md#two-panels)

## Sources

- [MIT · Internal flow and hydraulic diameter](https://web.mit.edu/snively/www/2_005%20Coursenotes-1.pdf)
- [F. M. White · Fluid Mechanics, external flow](https://warwick.ac.uk/fac/sci/eng/staff/ymc/members/former/azimi/project/references/white_frank_m._-_fluid_mechanics_4th_ed_mcgraw_hill.pdf)
