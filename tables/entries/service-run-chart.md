# Run charts and a sustained change in service

Status: candidate anchor entry

## Orientation

Plot the same measure in time order against a declared reference such as a baseline median. A run groups successive points on one side of the reference. A shift rule asks for a specified length on one side, whereas a trend rule follows successive rises or falls. State how ties, gaps and changing denominators are handled.

**Can a sequence reveal an improvement that two averages conceal?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `ordered-service-series` | Are equally defined service intervals kept in order? | chronology of observations |
| `run-reference` | Which median or baseline was fixed? | comparison line |
| `run-side` | Where is each point relative to the reference? | above, below or tied |
| `shift-rule` | Which sequence qualifies as sustained under the declared convention? | local signal criterion |
| `recording-break` | Did the service or recording definition change during the sequence? | comparability check |

## Root factorization

```text
service-run-chart
  := chronology of observations
   x comparison line
   x above, below or tied
   x local signal criterion
   x comparability check
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Shift and trend | several consecutive observations matter | A series entirely above a median can alternate up and down. A steady rise can begin below the median. |

## Dependencies and stopping boundary

A run chart can mark a pattern for investigation. Case mix, measurement changes and simultaneous interventions can supply rival explanations.

## Selection procedure

**Worked example** · A unit tracks weekly callback time against a baseline median of ten hours. The next values are nine, seven, eight, six, eight and seven.

All six are below the line. They meet a local six-point shift rule and do not form a steadily falling trend.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Monthly average | Keep order visible so a sustained pattern can be distinguished from a single large outlier. |

## Failure signs

The analyst reorders the weeks by performance before looking for a run.

## Cross-references

- [Process, outcome and balancing measures in care](balancing-measure.md)
- [Station history and climate record homogenization](station-homogeneity.md)
- [Time aggregation and observation frequency](temporal-aggregation.md)
- [Attributing a service population to a provider](provider-attribution.md)

## Sources and provenance

- [Institute for Healthcare Improvement, run charts](https://www.ihi.org/library/tools/run-chart-tool) · www.ihi.org
- [IHI, quality improvement essentials toolkit](https://dev.ihi.org/sites/default/files/QIEssentialsToolkit.pdf) · dev.ihi.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
