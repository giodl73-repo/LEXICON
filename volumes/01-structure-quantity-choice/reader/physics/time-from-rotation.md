# UT0, UT1, GMT and atomic time

UT0 is an Earth-rotation time derived at an observing station before correction for polar motion. UT1 accounts for the motion of the rotation pole relative to the crust. GMT, Greenwich Mean Time, is an older name associated with mean solar time at Greenwich. In ordinary civil use GMT often labels the zero-offset clock.

## Why a station matters

Imagine determining time from the passage of stars across a local meridian. A shift in where the rotation axis meets the crust changes the station’s effective astronomical longitude. Two stations can then give slightly different UT0 results. Applying the station-dependent polar-motion correction yields a common rotation measure, UT1.

## Which clock do we use?

Modern civil time uses Coordinated Universal Time, UTC, based on atomic time with adjustments to keep it close to rotation time. For a timetable GMT often means UTC+0. For an astronomical calculation specify the actual scale, date and precision. In a historical log also check whether the day was counted from noon or midnight.

## Change one thing

Can a station's UTC offset be used as its polar-motion correction?

An offset describes a civil clock convention. A polar-motion correction depends on observations of Earth’s orientation and the station location.

## Follow the Tables

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](../../../../tables/entries/geometric-reference-structure.md) · `reference-frame`
- [Event time, record time and time-zone offset](../../../../tables/entries/timestamp-semantics.md) · `local-clock-label`
- [Event time, record time and time-zone offset](../../../../tables/entries/timestamp-semantics.md) · `utc-offset`
- [Can two radial velocity entries be compared in the required solar-system frame?](../../../../guides/atlas/choose-a-reference-frame.md#reference-sun)

## Sources

- [European Space Agency · GNSS data processing, universal time](https://gssc.esa.int/navipedia/GNSS_Book/ESA_GNSS-Book_TM-23_Vol_I.pdf)
- [US Naval Observatory · Universal Time](https://aa.usno.navy.mil/faq/UT.html)
- [International Telecommunication Union · Time and frequency definitions](https://www.itu.int/dms_pubrec/itu-r/rec/tf/r-rec-tf.686-3-201312-i%21%21pdf-e.pdf)
