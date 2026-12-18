# Improve Existing

Find the smallest affected surface, its active component, the current user path and the
design or business behavior it relies on. A copy edit may need only the literal source and
a diff. Use [Task UX](../reference/task-ux.md) for navigation, choice, hierarchy, action or
recovery changes.

When the change depends on the design system or theming, use the
[project crawl](../reference/pipeline.md#persistence) where useful, then locate the
[design system](../reference/design-system.md#locate-the-owner) and inspect the relevant source files.
Keep approved components, typography, tokens, responsive behavior and keyboard paths where
they serve the task. Prefer local program or component changes that solve the problem.
Opening a new visual direction needs explicit scope or clear evidence it is the relevant problem.

State what changes, what remains an invariant and how to check the result. For a bug fix, use
the prior path or failure as the baseline. Check the changed surface and affected behaviors.
If a theme changes, probe matching states and contrast in each relevant theme. The
[pipeline](../reference/pipeline.md) owns verification and storage decisions.
