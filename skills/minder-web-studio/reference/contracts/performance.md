# Performance Contract

> Adapted from Modern Web Guidance under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../../ATTRIBUTION.md).

Start with the affected journey and the user's device and network conditions. Trace delayed
reading, input or feedback to an observed cause before changing preload, rendering or layout.

## Loading and responsiveness

- Use the project's stylesheet and script delivery conventions under its actual content security
  policy. Make critical styles available on first paint. Defer measured non-critical work without
  relying on inline event handlers for essential CSS. Use the [Security Baseline](security.md).
- For an identified LCP image, make it discoverable early and avoid lazy-loading it. Raise fetch
  priority selectively. Reserve image space with dimensions or CSS, and serve an appropriate
  source for displayed size. Defer offscreen assets when useful.
- When late content can move an available action, aim at it before the update. In a safe
  test, deliver the update, press at the original point and check which action ran. A test
  that locates the button again can silently follow it. If the target moved, trace what
  displaced it and retest under the same conditions. Expected expansion can be appropriate
  when it keeps the next action predictable.
- For delayed input, inspect the work on the critical path. Give the user immediate feedback,
  reduce unnecessary work and keep layout reads and writes from repeatedly invalidating each
  other. Measure the first visible response and when the result becomes usable separately.
  [INP](https://web.dev/articles/inp) helps investigate interaction latency. For a long operation, check that
  feedback reflects actual progress or a waiting state. Chunk or offload expensive work if
  measurement and the platform support it.
- Use containment when it helps the affected page and preserves layout, focus and access to
  content. Establish the effect in a trace or representative interaction test.

## Responsive layout

Check the widths, zoom levels and input modes where the layout is fragile. Keep text and controls
within the working width, and use the [accessibility contract](accessibility.md#pointer-targets-and-reflow)
for target size and reflow. Add a bounded, discoverable scroll region where a meaningful
two-dimensional layout needs it. Viewport units, fluid type and container queries are available
when they match the layout and supported browsers.

When compatibility matters, check the app's target browsers and choose a fallback that preserves
the affected task. [MDN compatibility tables](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Page_structures/Compatibility_tables)
and [Modern Web Guidance](https://developer.chrome.com/blog/cross-browser-by-default) are starting points.
