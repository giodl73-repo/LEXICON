# Hidden Markov models, particle filters and Kalman filters

A hidden Markov model describes a process with hidden states and observations. A filter uses observations up to the present to estimate the current state. These are different levels of description. A particle filter and a Kalman filter are methods for inference under particular models.

## A robot in a corridor

The robot could be in one of ten rooms. A transition model gives the probabilities of moving between rooms. A sensor model gives the probability of a reading in each room. In a small discrete hidden Markov model the filter can carry a probability for every room, predict one step forward and then update using the sensor reading.

## A moving coordinate

For a continuous position and velocity with linear dynamics, linear measurements and Gaussian initial uncertainty and noise, the standard Kalman filter updates the exact conditional mean and covariance under the usual independence assumptions. A particle filter represents the distribution with weighted samples. It can approximate nonlinear or non-Gaussian problems and maintain separate plausible locations. Too few samples can lose one of them.

## Change one thing

A second sensor reports tomorrow's position and we revise yesterday’s estimate. Is that still filtering for yesterday?

That revision uses later information. Estimating an earlier state with later observations is smoothing.

## Follow the Tables

- [State, Event, Transition, Process, and Lifecycle](../../../../tables/entries/state-event-transition-process-lifecycle.md) · `transition`
- [Probability, Risk, and Uncertainty](../../../../tables/entries/probability-risk-uncertainty.md) · `conditional-probability`
- [Model, Representation, and Simulation](../../../../tables/entries/model-representation-simulation.md) · `model`

## Sources

- [Carnegie Mellon · Hidden Markov models and particle filtering](https://www.cs.cmu.edu/~15281/coursenotes/hmm_pf/index.html)
- [Arulampalam and colleagues · A tutorial on particle filters](https://people.eecs.berkeley.edu/~pabbeel/cs287-fa09/readings/ParticleFilterTutorial.pdf)
