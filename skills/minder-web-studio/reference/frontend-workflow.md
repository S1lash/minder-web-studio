# Frontend Workflow

Use when designing, building or reviewing substantial website or app UI.

## Scope the reading

Start with the affected task, actual source and decisions still open. Open only the relevant
sections below. An established component can often resolve a local question directly.
Expand to source search, comparable alternatives or independent review when the uncertainty,
consequences or requested deliverable warrant it.

## Frame the work

Resolve three things separately: the destination, the requested change and the source artifact
or implementation. A supplied export can define the baseline even when the destination is an
existing repo. Resume project state only if a usable sidecar exists and the current request
actually builds on it. Review and options requests stay within their requested deliverable.

For an unresolved choice that changes scope, risk or approved design, ask the smallest question
that settles it. Follow any required project or user approval before building. Treat an explicit
preference as a project constraint when the user states it as one. Treat a suggested tactic as
an option to evaluate against the outcome.

## Choose and compose approaches

Establish the [design system](design-system.md#locate-the-owner) for the affected surface and
its canonical owner. For a substantial new UI, establish its coherent system before building.
For existing work, resolve the relevant project source and keep the decision at that scope.

When the change affects what people notice, understand, choose, do or resume, read
[Task UX](task-ux.md) before picking appearance. If a meaningful decision remains,
use [Design Decisions](design-decisions.md) to compare the current path or a minimal
candidate with an alternative. Choose and combine tactics by the work each one does. Record
the consequential trade-off and the observation that would make you change course.
If a source could resolve an open design or implementation question, start with
[Design and Implementation Sources](sources.md), or the specific [component sources](component-sources.md)
when the open question is component selection.

For visual direction work, use [Aesthetic Direction](../procedures/aesthetic-direction.md) and
the [catalog](../directions/_catalog.md) as vocabulary. Give expressive elements a purpose and a
fallback. On a follow-up such as “quieter”, “more alive” or “easier to scan”, use the current
artifact to turn the feedback into an observable change. Preserve the parts of the experience
the request relies on.

## Build or review

Keep the scope and the real content. Follow the relevant mode and contracts below. Fit the
implementation to the repo and its dependencies. Revisit an earlier design choice if the
implementation or verification reveals a conflict. Record the change in the plan when it
affects the agreed outcome or scope.

| Task signal | Reference |
|---|---|
| An ambiguity changes the deliverable | [Discovery](../procedures/discovery-questions.md) |
| Work on an existing UI or design system | [Improve existing](../procedures/improve-existing.md) |
| Use an export, mockup or supplied design as a baseline | [Handoff](../procedures/handoff.md) |
| Compare options or mix ideas | [Variations](../procedures/generate-variations.md) |
| Interactive controls for reviewing visual choices | [Tweakable reviews](../procedures/make-tweakable.md) |
| Select, extend or verify a shared primitive or component set | [Component Rules](modes/component.md) |
| Landing, app UI, component or presentation | [Landing](modes/landing.md), [App UI](modes/app-ui.md), [Component](modes/component.md), [Presentation](modes/presentation.md) |
| Affected implementation contract | [Accessibility](contracts/accessibility.md), [Forms](contracts/forms.md), [Dark mode](contracts/dark-mode.md), [Performance](contracts/performance.md), [CSS](contracts/css-architecture.md), [Security](contracts/security.md) |
| Motion is added, changed or being reviewed | [Motion](motion.md) |

## Verify and finish

Run checks on the changed surface. Use the bundled [static check procedure](pipeline.md#verification)
where useful and keep review of the affected behavior separate from visual fidelity. Establish
what the rendered interface does with an available interactive browser or relevant project test.
Test the expected result and a plausible failure or recovery path when risk warrants it.
For visual changes compare the rendered result at affected widths or themes. Use
[Polish Pass](../procedures/polish-pass.md) for the relevant lenses. Check revised motion against
[Motion](motion.md), including reduced motion when applicable.

Report the inspected or tested result and any check that could not run. Evidence from a
walkthrough supports the observed behavior and identifies likely usability issues. Evidence from
people using the design supports conclusions about their behavior.

Use [project or personal state](pipeline.md#persistence) only in its approved scope.
If the user chose Minder Publish, follow [Minder Publish Delivery](publish-delivery.md).
Deliver what changed, why a consequential choice was made, and the strongest check. Give the
result directly for a small edit. For an important decision, include the evidence that would
change the choice.
