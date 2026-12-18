# Accessibility Contract

> Adapted from Modern Web Guidance under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../../ATTRIBUTION.md).

Use the project's accessibility requirements. For web content, consult the applicable
[WCAG 2.2 criteria](https://www.w3.org/TR/WCAG22/) and check the behavior in the affected states.

## Structure & Semantics
- Use meaningful headings, landmarks and native semantics appropriate to the assembled page.
- Prefer tested native or project primitives for controls, navigation and dialogs. Use explicit
  ARIA to supply required semantics or restore them for a demonstrated platform behavior, such as
  [list semantics in Safari](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style#accessibility).
- Associate visible labels using explicit or wrapping labels where supported. Give every
  control a meaningful accessible name in its actual context.
- Set the [language of the page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)
  and language changes where applicable. Verify direction and localized labels.
- Native `disabled` suppresses activation. Use `aria-disabled` when discoverability in the
  focus order matters and the control can communicate why it is unavailable. Implement the
  activation guard separately and test keyboard, pointer and form submission paths that
  can invoke the action. [MDN aria-disabled](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled)

## Focus & Keyboard
- `:focus-visible` for custom focus rings — **never remove outline without replacement**. This is a blocker, not a suggestion.
- Never positive `tabindex` values — they break natural tab order. Only `0` (add to flow) or `-1` (programmatic focus).
- Preserve the native or component widget's [keyboard pattern](https://www.w3.org/WAI/ARIA/apg/patterns/).
  A custom button supports Enter and Space activation; other widgets have their own contracts.
- Skip links for long pages: anchor to `<main>` with `tabindex="-1"` on target.
- Never alter focus flow with CSS reordering (`order`, `grid` placement) without matching DOM order.

## Modals & Dialogs
- Native `<dialog>.showModal()` provides modal behavior when appropriate. Reuse the project's
  established accessible dialog implementation when it meets the contract.
- For a custom modal, make the background inert and verify focus on open, while it is open,
  and on return. Keep background actions available for non-modal overlays.

## Color & Contrast
- At AA, check 4.5:1 for normal text, 3:1 for large text (≥18pt or ≥14pt bold), and
  3:1 for relevant visual information identifying controls, states and essential graphics.
- When the backdrop changes during scrolling or motion, [inspect rendered contrast](../color.md#verify-contrast-and-states)
  where the foreground and background come closest in luminance, including between stops.
- Never color as the sole state indicator (error = red + icon + text, not just red).
- Check preferred increased contrast where supported. Test forced-colors behavior separately,
  including borders and focus cues independent of shadows.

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
- Check reading measure, wrapping and spacing for the content's actual language and user needs.
