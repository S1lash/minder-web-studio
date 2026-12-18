# Component and Design System Sources

This is an optional discovery guide organized by the capability at stake. Read the actual
project contract and [Component Rules](modes/component.md#choose-a-component-set) first.
Examples name different foundations and tools. Their value depends on the task, framework,
version, existing components, ownership model and the rights for the selected material.

## Discover and use a native provider

1. Locate the affected package's actual dependency and lockfile, component exports, token sources,
   documentation and available local connectors. Match the source to the installed version.
2. Ask a concrete question about a user task, such as whether a searchable multi-select fits
   a long list that requires selection and recovery. Search by intent. Read the selected
   component's usage guidance, API, states, accessibility and a credible alternative.
   Use a returned compatible candidate as the next lookup. Search again when the result leaves
   a different question unanswered. Retrieve usage first; add API details or examples for
   the specific missing information. A returned description or usage page can settle the
   comparison with a nearby alternative.
3. If the chosen system provides an original skill, MCP, registry or versioned docs index,
   use the relevant workflow in the authorized project scope. Inspect tool capabilities and
   use read/search before a write. Match the returned API to the local version and establish
   what the provider actually returned. An unmatched or unavailable provider leaves the
   installed sources, types and versioned docs available for the decision.
4. Verify the destination implementation and its consumers. When the task calls for importing
   a system, use its supported package, registry or linked design library workflow. Review the
   exact files, dependencies, token and CSS changes, license and local ownership before
   applying an authorized change. Record the decision in the project's existing system entry.
   Stop selecting providers when there is enough evidence to make the change and verify it.

Some tools also mutate state. A shadcn registry install can write source and change dependencies.
Storybook's published-review feature is a delivery action; local story reads and supported
tests have a separate scope. Check the actual tool before invoking it and use the selected
version's supported interfaces.

An available provider and a high search rank are evidence of discovery. A component needs its
own semantic and behavior fit. Source browsing is an option when installing or running a
provider would add cost or is outside scope. [Specialist workflow](sources.md#work-with-a-specialist)
owns invocation and reporting boundaries.

## Candidate implementations

| Source | What to retrieve and when to consider it |
| --- | --- |
| [React Aria AI](https://react-aria.adobe.com/ai), [Base UI](https://base-ui.com/llms.txt), [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) | Unstyled React interaction foundations for a custom visual language. React Aria offers its own skill and MCP. Base UI provides agent-readable docs; inspect the relevant Radix anatomy, keyboard and API reference. Compare behavior and fit for a missing control. |
| [shadcn skills](https://ui.shadcn.com/docs/skills), [MCP](https://ui.shadcn.com/docs/mcp), [registry schema](https://ui.shadcn.com/docs/registry/registry-item-json) | Source-owned components and registries. The native skill discovers project context, including component paths and base. The MCP can search and fetch items; inspect the exact registry item and diff because installation can change source, dependencies and styling. Choose a compatible base and keep one behavior owner. |
| [Intent UI](https://github.com/irsyadadl/intentui), [Fluid Functionalism](https://github.com/mickadesign/fluid-functionalism) | Examples of compatible styled implementations for their respective foundations. Inspect relevant upstream version, item terms and dependencies when evaluating a missing variant. |
| [Material UI MCP](https://mui.com/material-ui/getting-started/mcp/), [Ant Design MCP](https://ant.design/docs/react/mcp/), [Chakra UI MCP](https://next.chakra-ui.com/docs/get-started/ai/mcp-server), [Mantine's agent docs](https://mantine.dev/guides/llms/) | Established styled React ecosystems for appropriate tasks and themes. Retrieve component docs, props and examples; use theme, token or migration lookup where the selected provider supports it. Ant also exposes semantic styling details. Check component and premium-package availability at the active version. |
| [Nuxt UI native MCP](https://ui.nuxt.com/docs/getting-started/ai/mcp), [skill](https://github.com/nuxt/ui/tree/v4/skills/nuxt-ui) | Vue UI ecosystem. Use `search-components` by intent and `get-component` with selected sections such as `usage`. For missing props/slots/events, request `get-component-metadata`. Avoid retrieving the same full API twice. Match the project's Vue/Nuxt and library version. |
| [Bits UI](https://bits-ui.com/docs/llms), [Svelte MCP](https://svelte.dev/docs/ai/local-setup) | Svelte headless component guidance from the library and framework docs/checks from the official Svelte provider. Retrieve the two authorities for their respective jobs. |
| [Angular Material](https://material.angular.dev/components/categories), [Angular CLI MCP](https://angular.dev/ai/mcp) | Angular component APIs and examples, with Angular's native project and framework guidance. Read the component and CDK interaction contracts separately from general Angular tools. |
| [Web Awesome Agent Skills](https://webawesome.com/docs/ai/agent-skills) | Custom elements for compatible native, React, Vue, Angular or Svelte surfaces. Its package-versioned component skill supplies an intent decision tree and manifest-derived API guidance. A separate design skill covers composition and theme. Check package version and availability, including free and paid items. |
| [Helios MCP](https://helios.hashicorp.design/tooling/mcp-server) | HashiCorp's Ember design system. Search components, fetch actual API details, retrieve usage/accessibility guidance and inspect token aliases from its provider. Match the installed package; the provider's fallback docs can use a different revision. |
| [Carbon MCP](https://www.carbondesignsystem.com/getting-started/carbon-mcp/overview), [Polaris developer MCP](https://shopify.dev/docs/api/polaris/using-mcp) | Product/domain-specific systems with component guidance, tokens or validation. Carbon can suit compatible enterprise use cases; its [MCP setup requires account access](https://www.carbondesignsystem.com/getting-started/carbon-mcp/onboarding-and-setup). Polaris belongs to applicable Shopify extension/app surfaces. Confirm current scope and platform constraints. |
| [GOV.UK Design System](https://design-system.service.gov.uk/components/), [USWDS](https://designsystem.digital.gov/components/), [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/) | Public-service design systems and interaction patterns. Understand the context in which usage advice applies, test keyboard and role semantics, and keep the project's own visual identity where needed. |

## The project's own system

Use these when the agent needs to understand the actual components the team maintains:

- [Storybook manifests](https://storybook.js.org/docs/ai/reference/manifests) derive documented
  component metadata from code and stories. [Component Docs](https://storybook.js.org/docs/ai/skills/component-docs)
  provides a native skill for understanding usage and alternatives. [Storybook MCP](https://storybook.js.org/docs/ai/reference/mcp-server)
  is another supported access path. Discover components and inspect stories; run tests if the
  configured project exposes them. Match the installed Storybook version and supported framework.
  Treat its generated schema as provider-owned and use the native access workflow.
- [Figma Code Connect](https://developers.figma.com/docs/code-connect/) can map design
  instances to production imports and component-specific guidelines; check mapping, plan
  and seat access. [Pencil design libraries](https://docs.pencil.dev/design-systems/design-libraries)
  can carry visual components, themes and linked instances. Reconcile either mapping with
  the real code and states before implementing.
- [Spektral](https://spektral.design/docs/design-system-mcp/) describes release-scoped
  component intent, alternatives, behavior, API and tokens through its design-system server.
  [zeroheight](https://zeroheight.com/features/mcp/) and [Supernova](https://www.supernova.io/mcp)
  can expose a team's existing documented system. These are optional maintained context
  services; verify the relevant plan, permissions, current release, and data boundary.

Use [Component Gallery](https://component.gallery/) to compare anatomy and follow upstream
implementation links. A curated visual example can motivate a design hypothesis. Check the
specific source and terms when adopting code, assets or icons.
