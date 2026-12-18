# Design System

Every authored interface needs a coherent visual and interaction system. Establish its scope
from the deliverable, the people who maintain it and its existing contracts.

## Locate the owner

- For an existing product, find the authoritative design guidance, executable tokens,
  component exports, documented usages and tests. Resolve the affected implementation and
  installed versions before choosing a new foundation. A product may use an internally
  maintained system, a versioned shared package, or a public library with local extensions.
- For a new substantial product, establish the visual roles, reusable components and interaction
  conventions in its own codebase or the team's shared versioned library. Link these sources
  from the repository's existing entry or design documentation. Choose a foundation with
  [Component Rules](modes/component.md#choose-a-component-set).
- For a standalone page or small static site, its stylesheet and semantic HTML can carry the
  entire system. Define a purposeful palette by role, a type and spacing rhythm, and consistent
  native elements and states. Reuse the audience's approved identity when one exists.

For an authorized project without a design entry, a compact `DESIGN.md` or the existing
`.minder-web-studio/design-system.md` sidecar can point to the implementation and record
decisions that code alone cannot explain. Follow the project's organization. A local
correction only needs the relevant system slice. When a legacy system is incomplete,
strengthen the affected slice and propose wider consolidation if the work would exceed scope.

Public Web Studio owns the shared decision method and optional discovery sources. Each
project owns its visual identity, conventions and component choices. Personal preferences
apply to the authorized audience and task through the existing context policy.

## Make the system understandable

Make the applicable design intent and actual implementation reachable together:

- **Visual roles.** Identify the token source, semantic uses, supported themes, contrast
  relationships, layout rules and the reason for meaningful variants.
- **Components.** Explain the user job the component is meant to serve, when another
  component is preferable, its real import or element name, inputs, slots or events,
  composition rules, and responsibility for state and domain policy.
- **Behavior.** Document the applicable empty, loading, invalid, unavailable, selected and
  recovery states, focus and keyboard behavior, and responsive or motion fallback.
- **Evidence.** Point to a maintained example or story that exercises the actual primitive,
  relevant tests and a real route that uses it. Capture why a combination is supported.

Scale the documentation to the decisions that consumers make. For example, a button performs
an action while a link navigates. Explain when a disclosure, tabs or a searchable picker
fits the task, the behavior the caller supplies, and a failure path to test. An image
can illustrate a state. An executable example and its source prove the supported API.

Keep these facts with their actual owners. If behavior changes, reconcile the affected
guidance and examples with the implementation. A generated catalog should identify its
version and source.

## Give an agent access to the system

Prefer the project's supported ways to obtain context. For example:

- [DTCG tokens](https://www.designtokens.org/tr/2025.10/format/) can carry typed values and
  aliases. [DESIGN.md](https://github.com/google-labs-code/design.md) can carry visual intent
  and token roles when it is the chosen format.
- [Storybook component manifests and docs](https://storybook.js.org/docs/ai/reference/manifests)
  expose documented components, types and examples through supported framework integrations.
  Keep intent and usage constraints in the actual source documentation and stories.
- A [Custom Elements Manifest](https://github.com/webcomponents/custom-elements-manifest)
  can expose attributes, properties, events, slots and styling hooks. Pair it with guidance
  on which control fits the task.
- A visual library can be linked to actual imports using a supported mapping such as
  [Figma Code Connect](https://developers.figma.com/docs/code-connect/). Verify the code and
  interaction independently of a visual instance.

Read the selected system's actual docs using its supported [skill, MCP or local sources](component-sources.md).
Use the project's existing version and retrieve the relevant component detail rather than
loading an entire catalog. If the native tool is unavailable, read checked-out code, types,
documentation and examples directly. Keep the unresolved version or behavior explicit.

## Verify system use

Compare the chosen component with an appropriate alternative at the point of use. Exercise
the actual API, state transition, accessibility and theme or layout conditions affected by
the task. Inspect the real consuming route for domain behavior and integration. Check that
generated guidance matches the active source when it is used for handoff. The
[verification procedure](pipeline.md#verification) defines the evidence for the final result.
