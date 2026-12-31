# Neural networks, activation functions and training loss

A feedforward neural network applies learned weights and biases, then activation functions, across layers. A loss measures the discrepancy between a prediction and a training target. An optimizer changes parameters to reduce the training objective. The prediction rule and the process that selects its parameters have different jobs.

## Why add a nonlinearity?

A layer that computes 2x + 1 followed by one computing three times its input still gives a single affine function, 6x + 3. Insert a rectified linear unit that returns zero below zero and its input otherwise. Now the output can have a bend. Many such units can represent more complex patterns.

## What the training step does

Backpropagation applies the chain rule to calculate derivatives of loss with respect to parameters. Gradient descent uses those derivatives to choose an update. An excessively large step may overshoot. A falling training loss can also coexist with rising error on new examples.

## Change one thing

You stack ten layers that each apply only a matrix and a bias. Does depth alone give nonlinear predictions?

Their composition remains affine. Nonlinear behavior requires another operation or a different representation of the inputs.

## Follow the Tables

- [Model, Representation, and Simulation](../../../../tables/entries/model-representation-simulation.md) · `model`
- [System Composition, Architecture, Capability, Interface, and Dependency](../../../../tables/entries/system-composition-dependency.md) · `architecture`
- [Evaluation Measure, Scale, Criterion, and Score](../../../../tables/entries/evaluation-measure-scale-criterion.md) · `score`

## Sources

- [Google Machine Learning Crash Course · Neural networks](https://developers.google.com/machine-learning/crash-course/neural-networks)
- [Google Machine Learning Crash Course · Linear regression and gradient descent](https://developers.google.com/machine-learning/crash-course/linear-regression?trk=public_post_comment-text)
