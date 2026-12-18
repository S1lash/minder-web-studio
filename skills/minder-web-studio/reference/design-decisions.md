# Design Decisions

> Adapted from Anthropic Frontend Design under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../ATTRIBUTION.md).

Use this when more than one credible intervention could change the outcome or when several
techniques might interact. The ordinary finish for an isolated edit is its verified delta.

## Select an intervention

Start at the actual failure point. Name the person, their familiarity with the task, the
relevant constraints and the consequence of delaying or getting it wrong. Bring one useful
observation from the current interface, brief, or evidence. Make assumptions visible.

Keep the current path or its smallest plausible repair in the comparison. Introduce a second
approach when it can answer a material question. Name what would improve, what capability it
depends on, and what extra cost it brings to comprehension, operation, recovery or maintenance.
Require stronger evidence and safeguards when an action is frequent, hard to reverse, or depends
on data the user cannot see.

When outside examples expose a useful candidate, ask which condition makes it work here and
which change would make you remove it. Check the condition against the current task and use
the candidate only if it improves the comparison. Keep an observed result and a design
hypothesis distinguishable.

Mark choices only where they mattered. Record the chosen intervention and the reason, which
plausible option you passed on, and one outcome that would confirm or overturn the decision.
If choices are effectively equal, prefer the one with less new work for users and maintainers.

## Decide which capability to use

Name the uncertainty or work a capability would resolve. Borrow only what the current task
can use. A familiar component, existing project rule, native browser feature or plain HTML
may already do the job. Keep a tool available without calling it when the result would
remain the same. If two mechanisms serve the same job, compare them independently before
combining anything. A missing permission, an unverified output or a costly handoff can
change the choice. Offer the smallest fallback that preserves the user's result.
When one source settles an uncertainty at the requested risk level, move to implementation
or verification. Another provider earns a call through a distinct unresolved question.

For example, a dependency map can use Archify to draw authored relationships. A brief can
show its conclusion in text, with the map for readers who want to trace branches. When the
question is which of three values is largest, a small comparison can answer it directly.
A gallery or optional search may suggest typography or patterns. The actual project
content, audience, interaction and accessibility decide whether any suggestion survives.

## Compose compatible techniques

Give each technique a different job. Let the project design system own the appearance and
behavior primitives. Let the task decide which signals and controls deserve space. Techniques
may share underlying state when each serves a distinct moment. Check the resulting combination
for competing actions, repeated controls, unclear precedence, split state and unmet fallback.

For example, a filter panel edits a selection and nearby chips can expose active values while
the panel is closed. Use the same filter state. If the panel is already visible and self-explanatory
at the user's working width, duplicate chips may add visual scanning and keyboard stops.
In a frequent queue, keep common filters reachable and preserve their values on both return paths.
An irreversible bulk action earns an explicit review of the exact current scope. A result
needed later earns an inspectable status. A brief toast can supplement that status.

Compare alternatives on the same task, permissions, realistic data and device conditions.
Choose a prototype fidelity that can expose the relevant difference. Test the preferred
combination as its own candidate after mixing. If the addition has no distinct effect in
the combined path, remove it and recheck that path. Stop when the available evidence settles the
decision at the requested risk level, or when remaining uncertainty requires user observation.

For example, compare two uses of the same daily data. A line chart can help someone find when
two series diverge, with a summary or accessible values for details. A compact table can be the
whole answer when the job is to retrieve and copy a known date's exact value. A radar chart
would answer a different question about the shape of several attributes. Check the chosen
display by asking someone to find the moment of divergence or the exact number, respectively.

## Art direction

Take the subject, audience, existing brand and required behavior as inputs. Identify the
real actions, destinations, claims and available assets that affect what people should see
first. Check these before relying on them in a concept. If a necessary booking URL, image or
claim is missing, keep working on the supported parts and surface the dependency where it
affects delivery. Use the [copy guidance](copy.md) for factual release text and draft placeholders.

Use the project's tokens and component behavior for implementation. Treat a visual reference
as evidence of the intended presentation. Select a coherent visual language and a specific
expressive move when it communicates the subject or helps someone navigate it.
Borrow an isolated composition, type treatment, image placement or motion idea when it works
within the chosen tokens and states. Prefer a meaningful static composition when an expressive
element competes for attention or when its fallback would lose information.
Consult just the applicable craft reference for [type](type.md), [color](color.md),
[layout](layout.md) or [motion](motion.md).

For a direction that others will build from, record what the reference actually shows, the
property worth carrying over, how it changes the destination, and a check that can reject that
choice. Keep the inference visible. A screenshot can establish spatial hierarchy or color roles.
Behavior, accessibility, token names and responsive states need their own evidence. Add the
decision to the project's existing system or design plan. A small page can apply one useful
observation directly.

For an open brief, imagine substituting a comparable venue, product or person. What detail would
lose its meaning? Use the answer to connect the visual treatment to a real property of the
subject. Keep familiar controls where they aid recognition.

When a signature earns its space, explain its job, what warrants it, and how the narrow layout
and reduced-motion experience preserve meaning and action. Use real project assets or clearly
identified illustration. Reuse patterns that already work, including discoverability, semantic
structure, stable links and analytics events where relevant. Check the rendered affected
surface before making a claim about the result.

These practices draw on [Taste Skill's copy and voice exercises](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/copy-voice.md#L137-L155)
and [Anthropic Frontend Design](https://raw.githubusercontent.com/anthropics/skills/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md).
For maintenance, fixed-brand handoff and repetitive operational surfaces, existing work and
targeted checks supply the baseline.
