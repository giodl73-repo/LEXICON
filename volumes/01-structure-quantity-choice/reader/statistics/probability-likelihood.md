# Probability, likelihood and the direction of a question

Fix a probability model and its parameters to ask how probable different outcomes are. Fix the observations and vary the parameters to compare likelihoods. The same mathematical expression can support both readings, but the variable has changed.

## Three tosses, one observation

Suppose three independent coin tosses give heads, heads, tails in that order. For a specified heads probability p, this sequence has probability p²(1 − p). With p = 0.5 that is 0.125. If the observation is merely “two heads,” three orders count and the probability is 0.375.

## Compare parameter values

For the exact sequence, the likelihood at p = 0.8 is 0.128. That is only slightly higher than 0.125 at p = 0.5. Neither number gives the probability that its parameter is the true one. A Bayesian posterior would also require a prior and normalization. For continuous observations, likelihood commonly uses a density.

## Change one thing

If the order was never recorded, does the factor of three change the likelihood ratio for the two values of p?

It multiplies both likelihoods by three under this model and cancels in their ratio. It still changes the probability assigned to the observed event.

## Follow the Tables

- [Probability, Risk, and Uncertainty](../../../../tables/entries/probability-risk-uncertainty.md) · `event-probability`
- [Probability, Risk, and Uncertainty](../../../../tables/entries/probability-risk-uncertainty.md) · `likelihood-function`

## Sources

- [Penn State STAT 415 · Maximum likelihood estimation](https://online.stat.psu.edu/stat415/Lesson04)
- [Penn State STAT 504 · Discrete data](https://online.stat.psu.edu/stat504/Lesson01)
