# Annual parallax and stellar proper motion

Status: candidate anchor entry

## Orientation

Annual parallax is a shift in apparent direction caused by a changing observing position. Proper motion describes the object's angular drift across the sky relative to a reference frame. The two terms can contribute to the same series of positions.

**How much of a star's apparent motion follows the observer's orbit?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `astrometric-epoch` | When does the catalog position apply? | date associated with a position |
| `parallax-baseline` | How did the vantage point change? | change in observer position |
| `parallax-displacement` | Which part repeats with the observer's orbit? | apparent direction and orbital phase |
| `stellar-proper-motion` | What drift persists across matching orbital phases? | secular angular change in a frame |
| `astrometric-solution` | How are the two contributions distinguished? | joint fit to positions and observation times |

## Root factorization

```text
stellar-parallax
  := date associated with a position
   x change in observer position
   x apparent direction and orbital phase
   x secular angular change in a frame
   x joint fit to positions and observation times
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Parallax and proper motion | change of direction on the sky | Compare observations at matching orbital phases across years and at different phases within a year. |

## Dependencies and stopping boundary

A geometric frame specifies coordinates. This question distinguishes geometric displacement due to the observer from a longer-term angular trend. Physical transverse speed also requires a distance.

## Selection procedure

**Worked example** · A nearby star appears displaced in July relative to January. The next January it nearly returns to its first position.

Fit the seasonal displacement alongside any year-to-year drift. Avoid treating the entire January to July shift as secular motion.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Two sky positions | Separate orbital phase from elapsed time in an angular displacement. |

## Failure signs

A catalog extrapolates a half-year apparent shift indefinitely as proper motion.

## Cross-references

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Motion Measure](motion-measure.md)
- [Radial velocity and transverse stellar motion](stellar-velocity.md)

## Sources and provenance

- [How does Gaia study the Milky Way?](https://www.esa.int/articles/about-us/directorates/science/gaia/how-does-gaia-study-the-milky-way) · www.esa.int
- [Astronomy 1144: Lecture 6](https://www.astronomy.ohio-state.edu/thompson.1847/1144/Lecture6.html) · www.astronomy.ohio-state.edu

The example is synthetic. The choice of distinctions and their application are editorial.
