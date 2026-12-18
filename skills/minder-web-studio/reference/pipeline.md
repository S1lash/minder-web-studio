# Pipeline

## Route the request

Resolve destination, requested change and baseline as separate facts.

- **Destination** comes from the requested path, known project or current repo. A referenced
  artifact or URL is an input until the user names it as a write target.
- **Requested change** can be a narrow edit, interaction improvement, visual redesign,
  implementation, exploration or review. Preserve this intent throughout. Review, plan and compare
  requests do not authorize production edits.
- **Baseline** can be live code, a supplied handoff, or a fresh brief. A usable `.minder-web-studio/`
  sidecar can supply prior decisions for the same project. A directory alone is insufficient.
  Use the live source when it disagrees with stale or ambiguous sidecar evidence.

For an existing project inspect the changed path before selecting techniques. Use
[Improve Existing](../procedures/improve-existing.md) for live code or
[Handoff](../procedures/handoff.md) for a supplied artifact. When both are present, read the
destination's constraints, then apply the relevant handoff intent to the supplied artifact.

For a new personal project, an approved configured `projects_home` can supply the parent
directory. Check the target for collision. Use the host project's location conventions for
shared work. Create Git state only with scope that authorizes it.

## Scope and design plan

User-set limits, owner/project approval, factual and business contracts, accessibility, and
security constrain changes. Preserve the existing system and contracts outside the change.
Use judgment where the brief delegates choices. Resolve an actual conflict or material
uncertainty before crossing the relevant boundary. A known brand token, an explicit outcome,
or a settled preference gives information for the work.

A narrow reversible change needs a short description of the delta and a direct check. For a
larger or consequential change use the existing `design_plan` to capture:

- the task, audience, observed friction, and what must remain true;
- the selected intervention and the rejected option or trade-off if it influenced the outcome;
- an observable success condition and the finding that would reopen the decision;
- relevant visual choices, states, assets, technical constraints and verification.

When a real input blocks one part, continue the other authorized work that can be completed
correctly. Ask for the specific missing input at the affected step and identify any release
gate it leaves open. Preserve approved facts and copy.

If repository persistence is authorized, store these facts in the existing plan. Otherwise
write them in the session. A handoff repair uses the artifact and integrity gaps as its
baseline. An approved redesign establishes a new visual commitment while preserving the
applicable content, business semantics and interaction contracts.

## Build

Use the existing stack and components when applicable. Keep static content and restrained
interaction simple when the project has no framework requirement. Add dependencies only when
they solve a real need. Confirm any backend, persisted state, user data, or external actions
the flow relies on. Draw real progress, results and errors from real state. For a prototype,
label synthetic data or absent integrations and keep them local to the prototype.
Before applying an external contribution or a change after another editing session, re-read
the affected owning source and any approval that depends on its revision.

## Verification

Match the check to the claim and record which surface it reached.

1. **Diff and static checks.** Inspect affected inputs and paths. Run
   `node <package-root>/scripts/lint.mjs <changed-source-path> ...` for relevant supported UI code.
   Carry a requested `--plan <plan-path>` when declared color pairs need checking. Use
   `text: #212121 on #fff`, `large: #767676 on #fff`, or `ui: #767676 on #fff` to identify
   the role. Bare pairs retain text semantics. Exit 1 indicates a blocking finding. Exit 2
   indicates an input error or an incomplete requested check. Warnings are review signals.
   Static checks see literal source, not CSS cascade, real accessible names or a working flow.
2. **Rendered behavior.** For replaced controls, [check the original action and field mappings](../procedures/improve-existing.md).
   If an update can displace an action, [test the original target](contracts/performance.md#loading-and-responsiveness).
   When behavior is at risk, use browser tools or a project interaction test on the affected route.
   Use real entry paths and representative state. Assert the outcome in the next screen or
   state, including the relevant failure or return path. Check the keyboard path and affected
   viewport where they matter.
   A screenshot helps with rendered fidelity. State changes, focus, and action scope require
   separate observations. If absent, record what was inspected and the missing live check.
3. **Visual quality.** For an appearance change compare the result against the relevant intent.
   When fidelity to a supplied reference matters, compare paired captures of the same route,
   content, state, theme and viewport at a comparable crop and scale. Identify differences in
   the inputs before treating a difference as a regression. Report missing or unmatched
   evidence. Check fragile widths and themes. Apply the
   [Polish Pass](../procedures/polish-pass.md) lenses that fit the change. Inspect revised motion
   with the [Motion reference](motion.md), including a usable reduced-motion state.
4. **Usability evidence.** An expert walkthrough spots plausible issues. Use real observation
   or suitable product data when the claim is about actual discovery, decision time or behavior.
   Attach the strongest observed evidence and identify assumptions.

For repeatable behavior checks, set up a known starting state and assert the user-visible
result. If an existing regression check is repaired, preserve its original outcome assertion.
Use a known-broken control when adding a meaningful reusable check.

When a scenario fails, find the earliest wrong decision, source or integration. Return the
defect to its owner. Trace affected consumers of a shared component, token, route or asset.
Preserve the approved version, repair in source and replay the failure and neighboring uses
in the assembled result. For a shared link or promised continuation, reopen the exact artifact
or URL in the intended recipient's context. Check what must survive and what must stay private.
A successful Back action in the author's tab can depend on local state.

## Independent walkthrough

For a consequential direction or interaction, ask an independent reviewer early to challenge
the riskiest assumption. On the candidate, give a fresh reader or operator the actual artifact,
task and constraints. Withhold the expected route and author's explanation. Ask what they
understood, where they acted, what happened and how they recovered. Use separate specialists
only where their questions differ. If delegation is unavailable or outside scope, make a
separate review pass and disclose that it was a self-check.

Replay significant findings directly. Resolve disagreements against the brief and observed
behavior. An agent's walkthrough is expert evidence, distinct from human usability testing.
Return the requested artifact or decision first, with material limits. Distinguish technical
verification, user acceptance and permission to release.

## Persistence

For a design-system discovery question, start with the affected package or directory. Use
`node <package-root>/scripts/context.mjs crawl <project-directory> --summary` when it helps
identify sources. Its counts and samples include possible design guides, tokens, component
registries and manifests. Read selected owning files for actual values, API and behavior.
Full `crawl` output supplies literal declarations, scopes and conflicts for targeted investigation.
The helper expects a directory; a known source file or export can be read directly.

Use `resume <project-directory> --summary` when continuing a project with an approved sidecar.
Omit the summary option when detailed drift evidence is needed for a bounded scope. Treat
missing, changed or unresolved token evidence as a prompt to inspect live sources.
At a pause in substantial work, leave the selected version, relevant evidence, outstanding
owner decision and next permitted action discoverable in the existing project record or session.
On return reconcile these against the actual files and reopen only affected decisions.

Write approved project state under the existing `.minder-web-studio/` policy. Avoid creating sidecars for
a narrow edit or a read-only review. The optional personal index and design memory belong to the
personal environment only. Use `config`, `register`, `resolve`, `recent`, or `self-heal` only for
authorized personal projects. Shared or work projects use their authorized project storage.
Try `resolve` before relinking a moved personal project. Relinking requires a matching state ID.
Index records preserve the durable identity when updating the same project.
