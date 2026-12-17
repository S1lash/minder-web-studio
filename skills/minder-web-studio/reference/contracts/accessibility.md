# Accessibility Contract

> Adapted from Modern Web Guidance under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../../ATTRIBUTION.md).

Use the project's accessibility requirements. For web content, consult the applicable
[WCAG 2.2 criteria](https://www.w3.org/TR/WCAG22/) and check the behavior in the affected states.

## Structure & Semantics
- All content inside landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`, `<aside>`). No content floating outside.
- `<h1>`–`<h6>` in sequential hierarchy — never skip levels, never fake headings with styled divs.
- Prefer native HTML over ARIA: `<button>` over `<div role="button">`, `<dialog>` over custom modals, `<nav>` over `<div role="navigation">`.
- Never redundant ARIA (`<ul role="list">`, `<button role="button">`).
- `<label for="id">` with explicit association — never `placeholder` or `title` as the accessible name.
- Native `disabled` suppresses activation. Use `aria-disabled` when discoverability in the
  focus order matters and the control can communicate why it is unavailable. Implement the
  activation guard separately and test keyboard, pointer and form submission paths that
  can invoke the action. [MDN aria-disabled](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled)

## Focus & Keyboard
- `:focus-visible` for custom focus rings — **never remove outline without replacement**. This is a blocker, not a suggestion.
- Never positive `tabindex` values — they break natural tab order. Only `0` (add to flow) or `-1` (programmatic focus).
- Custom interactive elements: `Enter` → `keydown`, `Space` → `keyup` (matches native `<button>` behavior).
- Skip links for long pages: anchor to `<main>` with `tabindex="-1"` on target.
- Never alter focus flow with CSS reordering (`order`, `grid` placement) without matching DOM order.

## Modals & Dialogs
- Use `<dialog>.showModal()` — automatically traps focus and makes outside content inert. **Never implement custom focus traps** for native modal dialogs.
- For a custom modal, make the background inert and verify focus on open, while it is open,
  and on return. Keep background actions available for non-modal overlays.

## Color & Contrast
- At AA, check 4.5:1 for normal text, 3:1 for large text (≥18pt or ≥14pt bold), and
  3:1 for relevant visual information identifying controls, states and essential graphics.
- Never color as the sole state indicator (error = red + icon + text, not just red).
- `prefers-contrast: more` — test that the design doesn't break under forced high contrast.
- `@media (forced-colors: active)` fallbacks — never rely on `box-shadow` for borders in Forced Colors Mode.

## Live Regions
- `aria-live="assertive"` only for critical/time-sensitive announcements (data loss, session timeout). Everything else `"polite"`.
- Debounce frequent updates to live regions. One centralized region per urgency level.

## Motion
- Verify that states, focus and actions are usable with reduced motion. The
  [motion reference](../motion.md#11-accessibility) supplies implementation guidance.
- For WCAG 2.2 A, give users an operable way to pause, stop or hide nonessential movement
  that starts by itself, runs longer than five seconds and appears alongside other content.
  For nonessential parallel content that updates automatically, let users pause, stop, hide
  it or set its update frequency. That case has no five-second exception.
  [Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- Apply the applicable [flashing criterion](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html).

## Pointer targets and reflow

For WCAG 2.2 AA, [Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
uses 24×24 CSS px and includes exceptions such as spacing. Choose larger targets where
touch frequency, accuracy and the available layout warrant it. [Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
uses 44×44 CSS px at AAA, with its own exceptions.

Check [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) where layout changes.
For vertically scrolling content the AA reference width is 320 CSS px. A table, map or other
part needing a two-dimensional layout can retain it while surrounding content reflows. Check
that controls and focused elements remain reachable.

## Images & Media
- All images have meaningful `alt` text (or `alt=""` if purely decorative).
- Prefer scalable type conventions and verify that text and controls remain usable when zoomed
  or enlarged within applicable requirements.

## Typographic Readability
- Body text max ~65 characters (`max-w-[65ch]`).
- `text-wrap: balance` for headlines, `text-wrap: pretty` for body text — never apply either on `*`.
