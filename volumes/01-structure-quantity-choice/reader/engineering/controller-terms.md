# Proportional, integral and derivative control

A proportional controller reacts to present error between a target and a measurement. A PI controller also accumulates error over time. A PD controller adds a response to how rapidly the error changes. The three terms of a PID controller can therefore react differently even when the present reading is identical.

## A room below target

Two rooms are each one degree below their targets. One has stayed there for an hour. The other is warming quickly after a cold start. The same proportional term requests the same action. Integral action reflects the past shortfall. A derivative term can moderate the response as the error shrinks quickly.

## What can go wrong?

A sustained error can build up an integral term while the heater is already at maximum output. The result can be overshoot after the disturbance ends. A derivative estimate can amplify measurement noise. Practical designs can limit accumulation and filter the derivative. Stability still depends on the actual plant and settings.

## Change one thing

The current error becomes zero for an instant. Must all three terms vanish?

The proportional contribution goes to zero. Accumulated error can remain, and a moving signal can pass through zero with a nonzero slope.

## Follow the Tables

- [Objective, Control, Monitoring, and Response](../../../../tables/entries/control-monitoring-response.md) · `feedback-control`
- [Objective, Control, Monitoring, and Response](../../../../tables/entries/control-monitoring-response.md) · `set-point`
- [Objective, Control, Monitoring, and Response](../../../../tables/entries/control-monitoring-response.md) · `actuator`

## Sources

- [University of Michigan · Introduction to PID controller design](https://ctms.engin.umich.edu/CTMS/index.php?example=Introduction&section=ControlPID)
