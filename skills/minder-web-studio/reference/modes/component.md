# Component Rules

Reuse the component and token contracts the project already relies on. Extend a current
primitive when the missing capability fits it. Introduce a component or dependency when a
concrete need remains, and compare its semantics, state contracts, compatibility and maintenance
cost against the smallest viable alternative.

Prefer APIs that express domain-free behavior and variants. Keep application policy and data
ownership with their callers. Use composition when it simplifies real combinations. Expose
documented states, slots or variants when consumers need them. Point to an existing component
index or Storybook if the project has one.

Check the changed component through a real consumer and the affected interaction states. Keep
the component's supported inputs and behavior intact when extending it.
