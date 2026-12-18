# Visual Explanations

Name the question the reader should answer and the relationships they need to see. Choose a
comparison for a choice, a flow for sequence or recovery, a state diagram for permissible
transitions, or a map for dependencies. Preserve the decision, direction, labels and evidence.
Give essential meaning in nearby text and verify one real question against the source.

## Decide what Archify should provide

Minder Web Studio owns the content, reading order, typography and page. Choose a representation
that serves that question. An existing project renderer or simple native figure may suffice.
Archify can supply layout or exploration when those capabilities add distinct value or are
requested. Give the selected renderer the smallest relevant set of nodes, edges and labels.

- When one outcome or short path is the whole question, use a compact figure, a comparison,
  or an ordered sequence. A readable inline export can carry the answer.
- When branches, routes, states or dependencies need exploration, consider the selected tool's
  verified interactive output. For a reading page, embed it inline. Make it visible when it
  carries the main answer. Use a named in-page disclosure when it is optional. Keep a short
  explanation next to it and verify the viewer in the actual page.
- Use a standalone viewer for a graph that is itself the deliverable or needs screen space
  unavailable in the host. Preserve the primary reading path and relevant details in the host.

## Connect the tool

Look for an authorized local Archify skill or executable. For owner-only material, a renderer
section in the [local owner context](authoring-preferences.md#local-owner-context) can identify
the installation. Read its skill and the relevant
mode or viewer reference for schema, supported exports, network behavior and verification.
Follow the audience's requirements for hand-drawn diagrams, asset rights and visual identity.
Before sharing output that includes viewer code, preserve the license from the exact
renderer version and its applicable third-party notices. Carry them with the HTML or
in its delivery bundle. Preserve embedded font notices and check the permissions of
any marks, fonts, or source artwork the output actually uses. An inline frame and a
standalone viewer both distribute their included code.

Prefer a local supported export for a static figure. For executable HTML, treat the viewer as
its own document. Use the installed tool's documented embedding mode and a sandboxed iframe
with only the permissions the tested experience requires. Test keyboard entry, exit and the
main route or branch at desktop and narrow widths. Check that the nearby text remains readable
if the frame or script fails. For static delivery, verify the embed against the actual file or
site payload. If Archify is absent, use a local representation that preserves the question and
answer. Surface missing viewer-specific behavior when it is requested.

[Archify upstream](https://github.com/tt-a1i/archify)
