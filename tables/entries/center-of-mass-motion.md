# Center of mass and internal motion

Status: candidate anchor entry

## Orientation

The center of mass is the mass-weighted mean of positions. For a fixed collection of constant total mass, its velocity equals total momentum divided by total mass. Internal pushes redistribute momentum among parts. The net external force determines the acceleration of the center of mass in an inertial frame.

**Can parts moving inside a system accelerate its center of mass?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `system-membership` | Which masses remain in the chosen system? | fixed inventory |
| `mass-weighted-position` | Where is the weighted center? | position of the center of mass |
| `external-resultant` | What net force acts from outside? | external influence |
| `center-velocity` | What total momentum per unit mass does the system have? | motion of the center |
| `relative-separation` | How do individual parts move about that center? | internal motion |

## Root factorization

```text
center-of-mass-motion
  := fixed inventory
   x position of the center of mass
   x external influence
   x motion of the center
   x internal motion
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Motion of a part and motion of the center | the configuration changes | Add the momenta of all included parts before inferring motion of the whole. |

## Dependencies and stopping boundary

A system losing matter through its boundary needs additional momentum accounting. A changing outline alone cannot locate the center of mass.

## Selection procedure

**Worked example** · A spring pushes apart two carts initially at rest on a horizontal track. One cart is twice as massive as the other.

With no external horizontal impulse, their momenta cancel. The lighter cart moves twice as fast in the opposite direction. The center stays fixed horizontally.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Weighted average | Track which motions an internal push can change and which require an outside influence. |

## Failure signs

A diagram follows the midpoint of the cart positions even though their masses differ.

## Cross-references

- [Motion Measure](motion-measure.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [When one billiard ball stops and the other leaves](head-on-collision.md)

## Sources and provenance

- [LibreTexts, center of mass](https://phys.libretexts.org/Bookshelves/University_Physics/Physics_%28Boundless%29/7%3A_Linear_Momentum_and_Collisions/7.5%3A_Center_of_Mass) · phys.libretexts.org
- [OpenStax, conservation of momentum](https://openstax.org/books/physics/pages/8-2-conservation-of-momentum) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
