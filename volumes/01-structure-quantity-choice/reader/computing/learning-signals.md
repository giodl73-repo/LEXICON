# Supervised and unsupervised learning

In supervised learning, examples come with target answers such as a price or a category. In unsupervised learning, the fitting task has no supplied answer for each example. The system might seek groups or a compact description of the observations.

## Who supplied the target?

Imagine a library with borrowing histories. Predicting the number of renewals from earlier loans uses a numerical target. That is regression. Predicting whether a book will be renewed at all uses a category. That is classification. Both can use historical records as labels without anyone annotating them by hand.

## A cluster needs an interpretation

Now hide renewals and group readers by the mix of books they borrow. The algorithm may find several clusters. The distance measure and the features still reflect human choices. A cluster number does not establish that a named kind of reader exists.

A system can also create a training target from part of the input, such as a missing word. This is often called self-supervision. Ask how the targets were obtained before classifying a whole pipeline.

## Change one thing

The library predicts a cluster number assigned in yesterday’s analysis. Which part is supervised?

Grouping the records without targets was unsupervised. Fitting a predictor to reproduce the assigned numbers uses those numbers as labels. Accuracy at that task says little about the usefulness of the groups.

## Follow the Tables

- [Prediction, Forecast, Conditional Projection, Backtest, and Forecast Skill](../../../../tables/entries/prediction-forecast-conditional-projection-backtest-skill.md) · `prediction`
- [Pattern, Regularity, Motif, Template, and Pattern Formation](../../../../tables/entries/pattern-regularity-motif-template-pattern-formation.md) · `pattern-description`

## Sources

- [Google Developers · Types of machine learning](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml)
- [Google Developers · Clustering vocabulary](https://developers.google.com/machine-learning/glossary/clustering)
