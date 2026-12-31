# Deviance in CART and rpart

For a CART-style tree fitted with rpart, the node value called deviance or dev records a form of loss for treating that node as a leaf. Its definition depends on the fitting method. Read the method, weights and loss settings before comparing two numbers. The name does not always denote a likelihood deviance.

## A regression node

For ordinary least-squares regression with equal weights, a leaf predicts its mean. Observations 2, 4 and 6 give a prediction of 4 and a residual sum of squares of 8. A split into {2, 4} and {6} leaves total squared error 2. The reduction of 6 describes fit on those observations.

## A classification node

With ordinary unit costs and empirical class proportions, predicting the majority class in a node of seven reds and three blues makes three errors. The reported node risk can reflect prior probabilities and a loss matrix. The Gini or information criterion used to choose a split measures impurity and can change even when the number misclassified stays fixed.

## Change one thing

The training loss dropped after a split. Must the deeper tree be better for new cases?

The split was selected with these observations. Check validation or cross-validation performance and how the complexity of the tree was chosen.

## Follow the Tables

- [Evaluation Measure, Scale, Criterion, and Score](../../../../tables/entries/evaluation-measure-scale-criterion.md) · `measure`
- [Residual patterns and model adequacy](../../../../tables/entries/residual-structure.md) · `residual-definition`
- [Classification threshold and confusion matrix](../../../../tables/entries/classification-threshold.md) · `positive-class-convention`

## Sources

- [CRAN · User-written split functions in rpart](https://cran.r-project.org/web/packages/rpart/vignettes/usercode.pdf)
- [CRAN · Introduction to recursive partitioning using rpart](https://cran.r-project.org/web/packages/rpart/vignettes/longintro.pdf)
- [R reference · Residuals from an rpart object](https://stat.ethz.ch/R-manual/R-devel/library/rpart/html/residuals.rpart.html)
