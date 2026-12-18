# Component Rules

Reuse the component and token contracts the project already relies on. Extend a current
primitive when the missing capability fits it. Introduce a component or dependency when a
concrete need remains, and compare its semantics, state contracts, compatibility and maintenance
cost against the smallest viable alternative.

## Choose a component set

Identify the controls that share behavior across the affected flows. A new application with
recurring complex controls can use one compatible foundation. A simple page can use native
controls. In an existing product, start from its own tokens, primitives and real consumers.

For a gap, compare a native or existing implementation with one credible external candidate.
Inspect the behavior the project would inherit for keyboard use, focus, state, validation and
responsive layout. Check the exact item, its dependencies and assets for redistribution rights
and compatibility. An attractive example may inform composition while the project's primitive
continues to own behavior. Keep one owner for interactive state, even when a separate visual
layer adds motion. Record the chosen owner, the relevant state coverage and any adoption cost
in the existing plan. Retrieve the selected system's usage guidance and actual API using its
native workflow when available. [Component and Design System Sources](../component-sources.md)
offers compatible candidates across stacks.

## Build and verify

Prefer APIs that express domain-free behavior and variants. Keep application policy and data
ownership with their callers. Use composition when it simplifies real combinations. Expose
documented states, slots or variants when consumers need them. Keep the component's intent,
alternatives and usage evidence reachable as part of the [design system](../design-system.md#make-the-system-understandable).

Use an existing component catalog or Storybook to exercise the supported variants on production
components. For a new recurring pattern, add a representative state to the project's existing
verification surface when its consumers need to share or reproduce it. Check a real consuming
route as well, including the state or failure path that motivated the change. Keep the
component's supported inputs and behavior intact when extending it.
For shared foundations across frameworks or wrappers, inspect each adapter's properties, events,
forms and focus contract. Replay the same relevant outcome in every affected consumer.
