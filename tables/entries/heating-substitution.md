# Lamp heat and displaced space heating

Status: candidate anchor entry

## Orientation

For the same light service, compare the electrical saving with any extra heating required. Count only heat that reaches the conditioned space while the heating system can respond. A resistance heater may replace a useful unit of lamp heat with roughly one unit of electricity. A heat pump can deliver that heat with less electricity by moving energy from outside.

**If a lamp heats the room, does efficient lighting save energy in winter?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `lighting-service` | Is useful illumination held fixed? | same lighting task |
| `indoor-heat-gain` | Which part of the lamp input becomes heat indoors? | heat reaching the conditioned space |
| `heating-coincidence` | Is added heat useful at this time? | overlap with heating demand |
| `heating-displacement` | How much heating output actually falls? | thermostat response |
| `replacement-energy` | What purchased energy replaces the useful heat? | heating efficiency and energy carrier |

## Root factorization

```text
heating-substitution
  := same lighting task
   x heat reaching the conditioned space
   x overlap with heating demand
   x thermostat response
   x heating efficiency and energy carrier
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Heat delivered and electricity bought | an indoor energy budget | Calculate how much electrical input the actual heater needs to replace the useful heat. |

## Dependencies and stopping boundary

The comparison changes during cooling, with escaping light, different fuels or room-by-room controls. Electricity use, bills and emissions are separate totals.

## Selection procedure

**Worked example** · An efficient lamp saves 60 watt-hours. Suppose the full 60 watt-hours of lost heat must be replaced by a heat pump delivering three units of heat per unit of electricity.

The pump uses 20 extra watt-hours. Net electrical saving is 40 watt-hours. With no demand for heat the lighting saving can stand alone.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Lamp efficiency label | Connect the lighting change to the response and efficiency of the building system. |

## Failure signs

A calculation cancels all savings against heating even in a room with no heating demand.

## Cross-references

- [Energy service and conversion loss](energy-service.md)
- [Thermodynamic System, Boundary, State, Process, Phase, and Transition](thermodynamic-system-state-phase.md)
- [Conductive heat rate and heat flux](conductive-heat-flux.md)
- [Negative work during a controlled descent](controlled-descent.md)

## Sources and provenance

- [OpenStax, heat pumps and refrigerators](https://openstax.org/books/college-physics/pages/15-5-applications-of-thermodynamics-heat-pumps-and-refrigerators) · openstax.org
- [US Department of Energy, residential lighting](https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/strategy_guideline_high_perf_lighting.pdf) · www1.eere.energy.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
