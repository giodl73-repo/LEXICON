# Conditional probability, Bayes’ rule and base rates

Bayes’ rule updates a prior probability in light of evidence. For two competing categories, weight each prior by the probability of the evidence in that category and divide each weight by their sum. A high probability of a signal given a category need not imply a high probability of the category given the signal.

## Use counts you can inspect

A library has 1,000 books, 100 of them on loan. A delayed catalogue update flags 80 of the 100 loaned books and 90 of the 900 others. The flag catches 80% of loans. But only 80 of the 170 flagged books are on loan, about 47%. The second question changes the denominator.

## Change the starting population

If half the books were on loan and the flag rates stayed at 80% and 10%, then 400 loans and 50 other books would be flagged. The posterior probability of a loan given a flag would rise to about 89%. The update depends on both signal quality and prevalence.

## Change one thing

Two reports repeat the same catalogue flag. Can you count that as two independent signals?

A copy adds no new observation. You need evidence about how the reports depend on each other before combining them.

## Follow the Tables

- [Probability, Risk, and Uncertainty](../../../../tables/entries/probability-risk-uncertainty.md) · `conditional-probability`
- [Base rates and case evidence in judgment](../../../../tables/entries/base-rate-neglect.md) · `background-prevalence`
- [Base rates and case evidence in judgment](../../../../tables/entries/base-rate-neglect.md) · `updated-proportion`

## Sources

- [Penn State STAT 414 · Bayes’ theorem](https://online.stat.psu.edu/stat414/Lesson06)
