# Vapor pressure and liquid left in a closed container

Status: candidate anchor entry

## Orientation

For a pure liquid in equilibrium with its vapor, saturation pressure depends on temperature. If some vapor is removed, further evaporation can restore that pressure while liquid remains and temperature is restored. Once the liquid runs out, the gas alone responds to the amount remaining, temperature and volume.

**Why can vapor pressure stay nearly constant as some vapor leaves?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `volatile-component` | Whose vapor contributes the pressure? | chemical identity |
| `liquid-reserve` | Does a liquid phase remain after the change? | coexisting phase |
| `equilibrium-temperature` | Has the system returned to the same temperature? | thermal condition |
| `saturation-pressure` | What partial pressure balances evaporation and condensation? | equilibrium value |
| `depletion-regime` | When does the pressure begin to depend on gas inventory alone? | loss of the liquid phase |

## Root factorization

```text
equilibrium-vapor-pressure
  := chemical identity
   x coexisting phase
   x thermal condition
   x equilibrium value
   x loss of the liquid phase
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Vapor pressure and total pressure | a gas presses on the container | Separate the volatile substance’s partial pressure from any other gases present. |

## Dependencies and stopping boundary

Mixtures need composition information. A pressure at equilibrium cannot by itself predict a discharge rate or the time needed to re-equilibrate.

## Selection procedure

**Worked example** · A historical aerosol description says a liquefied propellant replenished its own vapor as product was dispensed.

The liquid reserve and appreciable vapor pressure explain the sustained push. Temperature change, composition and depletion limit the simple account. A trade name alone cannot specify the substance.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Phase diagram | Explain the role of a liquid reservoir in maintaining vapor pressure. |

## Failure signs

An estimate treats a can containing liquid and vapor as a fixed amount of gas throughout its use.

## Cross-references

- [Thermodynamic System, Boundary, State, Process, Phase, and Transition](thermodynamic-system-state-phase.md)
- [Chemical Reaction, Stoichiometry, Extent, Rate, Equilibrium, and Catalyst](chemical-reaction-stoichiometry-equilibrium.md)
- [Matter and Load Measure](matter-load-measure.md)
- [Terminal settling and the time for dust to fall](particle-settling.md)

## Sources and provenance

- [OpenStax, phase changes](https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes) · openstax.org
- [Chemistry LibreTexts, vapor pressure](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Physical_Properties_of_Matter/States_of_Matter/Properties_of_Liquids/Vapor_Pressure) · chem.libretexts.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
