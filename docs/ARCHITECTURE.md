# Minder Web Studio Architecture

The shared [skill entry point](../skills/minder-web-studio/SKILL.md) selects the active path.
The [pipeline](../skills/minder-web-studio/reference/pipeline.md) owns scope, checks and storage.
[Design Decisions](../skills/minder-web-studio/reference/design-decisions.md) owns comparison,
composition, and criteria for dropping or revisiting a technique. [Task UX](../skills/minder-web-studio/reference/task-ux.md)
connects these decisions to a user's situation and a walkable result.

[Author a Page](../skills/minder-web-studio/procedures/author-a-page.md) is the short route for
authored reviews, explainers, and narratives. The page owns the reading experience. The optional
[Publish handoff](../skills/minder-web-studio/reference/publish-delivery.md) owns delivery and
[Archify guidance](../skills/minder-web-studio/reference/visual-explanations.md) owns the tool seam
for diagrams. Both use the tool's existing public interface.

## Responsibilities

- **Skill and procedures.** Resolve destination and intent, check constraints, read applicable
  references, inspect the relevant baseline, make the change or review, and surface evidence.
- **Specialists.** [Source selection](../skills/minder-web-studio/reference/sources.md#work-with-a-specialist)
  owns the handoff, evidence of use and fallback. The original provider owns its process
  and supporting tools. The studio reconciles contributions in the combined experience.
  [Independent review](../skills/minder-web-studio/reference/pipeline.md#independent-walkthrough)
  tests consequential choices on the delivered surface.
- **Mode and craft references.** Provide applicable tools and trade-offs. Product contracts and
  approved project decisions constrain the design. Presets and static taste signals inform
  review where the user delegates a choice.
- **Design systems.** [The project design-system method](../skills/minder-web-studio/reference/design-system.md)
  connects intent, executable tokens, component semantics and consuming routes.
  [Component sources](../skills/minder-web-studio/reference/component-sources.md) provides optional
  discovery across ecosystems. Each project owns its own system and foundation.
- **Static helpers.** The frontend lint checks bounded literal findings and declared contrast
  pairs. The context helper reports sources, theme scopes, collisions and unresolved tokens,
  with counts and samples for a bounded discovery pass.
  A browser or project interaction test verifies effects resulting from user actions.
- **State.** The project retains applicable decisions and artifacts under its approved storage
  policy. The optional personal index has a separate scope. Its writer serializes updates
  and replaces complete records. The local authoring profile is an optional input kept outside
  project output. Work projects use their own storage.
- **Installation.** The portable folders have standard Agent Skills names. Codex reads
  them from the checkout. The [Claude installer](../scripts/install-claude.mjs) renders two
  family commands into a local snapshot with the same relative paths between skills, docs
  and helpers. The motion review entry uses the same shared reference for focused audits or
  vocabulary. See [installation](../README.md#install).

## Verification

The [maintainer notes](README.md#verifying-a-change) give runnable checks. Independent model
walkthroughs should use the same synthetic task and artifacts, with the rubric held by the
reviewer. Evaluate the actual decision, rejected option, scope, and proof it would require.
Use paired correct and intentionally broken fixtures to verify an assertion can tell the
difference.

## Sources

[Attribution](../ATTRIBUTION.md) maps adapted materials and external integrations to their origin.
The active behavior is defined by the skill, procedures and pipeline.
