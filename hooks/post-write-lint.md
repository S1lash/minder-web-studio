# Post-write verification

The supported lint entry point is the shared CLI described in
[Verification](../skills/minder-web-studio/reference/pipeline.md#verification).
Run it on relevant changed source when preparing evidence for a change.

Hook configuration belongs to the host project or runtime. Use the same CLI if a project
chooses to surface changed-file diagnostics in an existing hook. An automatic diagnostic has
the same reach as the explicit command. Keep browser and project checks for its blind spots.
