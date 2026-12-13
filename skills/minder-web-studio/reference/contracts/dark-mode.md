# Dark Mode Contract

> Adapted from Modern Web Guidance under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../../ATTRIBUTION.md).

Apply when a change adds, adjusts or depends on a theme. Trace the project's preference source,
precedence, tokens and first-paint mechanism. Extend those same paths if they support the task.

## Theme and controls

Use the project's existing options and precedence. For a new theme, consider system preference
as the initial choice. Offer explicit light, dark or system selection where returning to the
device setting is useful. Persist only the intended preference with the project's mechanism.
When initial theme application needs script, use the project's CSP-compatible bootstrap.

Ensure that browser-rendered controls and the root background agree with the active theme.
Use `color-scheme` as appropriate for native rendering. Use a color-scheme meta hint only when
it matches the initial rendering strategy. CSS tokens can use `light-dark()` when support and
the cascade fit. Existing media queries, theme attributes and server-rendered theme can supply
the solution.

## Verify

Exercise both affected themes and their relevant control states. Check initial render, reload,
and system changes if supported. Confirm persistence and the intended precedence, including the
ability to return to system mode if offered. Inspect overlays, focus and validation states in
the rendered theme. Apply [accessibility](accessibility.md) and [performance](performance.md)
to the relevant changes.
