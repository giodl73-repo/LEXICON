# Feedback and the three parts of a PID controller

An open-loop command is set without using the measured result to correct it. Feedback uses information about that result. A PID controller combines proportional, integral and derivative terms to respond to a tracking error and how it changes.

## A slow display platform

A model platform should rotate at a constant speed. A heavy display slows it down. A proportional term reacts to the current gap between target and measured speed. An integral term responds to accumulated error, so a small persistent shortfall can matter. A derivative term responds to rate of change and can help damp motion.

## Identify the trade-off

Greater response can shorten a delay and also increase overshoot. An actuator at its limit cannot execute a larger command. Meanwhile an integral can keep accumulating. Differentiation can make noisy measurements conspicuous. The three labels alone cannot predict stability.

## Change one thing

The error reaches zero for an instant. Must the controller output also be zero?

The proportional contribution vanishes at that instant. Earlier error can remain in the integral, and the error can still be changing.

## Follow the Tables

- [Objective, Control, Monitoring, and Response](../../../../tables/entries/control-monitoring-response.md) · `set-point`
- [Objective, Control, Monitoring, and Response](../../../../tables/entries/control-monitoring-response.md) · `feedback-control`
- [Objective, Control, Monitoring, and Response](../../../../tables/entries/control-monitoring-response.md) · `actuator`

## Sources

- [University of Michigan · Introduction to PID control](https://ctms.engin.umich.edu/CTMS/index.php?example=Introduction&section=ControlPID)
