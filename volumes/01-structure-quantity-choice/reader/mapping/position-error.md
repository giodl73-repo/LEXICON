# Measuring the accuracy of latitude and longitude

Decimal places describe how finely latitude and longitude are written. Positional accuracy asks how close a reported location is to the location it is meant to represent. Compare recognizable points with independent, more accurate reference positions in a common coordinate reference system.

## Turn a pair of offsets into a distance

Identify the same corner in both sources. Use a geodesic distance or an appropriate local metric grid. In a grid with negligible local distortion, a point 3 meters east and 4 meters north of its reference has a horizontal error of 5 meters. Raw degree differences need conversion. A degree of longitude spans less ground toward the poles.

## Test a dataset

Choose well-distributed checkpoints apart from the points used to fit the map. Compute the square root of the mean of the squared horizontal distances for an RMS error. Also examine direction and outliers. A consistent eastward shift may indicate a reference or registration problem. Report the sample, method, units and uncertainty in the reference.

## Change one thing

Ten readings cluster tightly around a point 12 meters from the surveyed mark. What improved?

The cluster shows repeatability. Averaging may reduce scatter and still leave the common displacement largely intact.

## Follow the Tables

- [Position uncertainty and mapped displacement](../../../../tables/entries/map-position-uncertainty.md) · `location-error`
- [Georeferencing and the choice of control points](../../../../tables/entries/map-georeferencing.md) · `independent-checkpoint`
- [Claim and Evidence](../../../../tables/entries/claim-evidence.md) · `measurement`
- [Does the mapped entrance to the mill meet the project's accuracy requirement?](../../../../guides/atlas/check-the-overlay.md#mill-pin)
- [Does the survey put the peg within three meters of its reference?](../../../../guides/atlas/check-the-overlay.md#survey-peg)

## Sources

- [Federal Geographic Data Committee · National Standard for Spatial Data Accuracy, part 3](https://www.fgdc.gov/standards/projects/accuracy/part3/chapter3)
- [IETF · RFC 7946, section 3.1.10 on uncertainty and precision](https://www.rfc-editor.org/info/rfc7946/)
