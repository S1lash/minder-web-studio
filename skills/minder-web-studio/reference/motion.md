# Motion Reference

> Adapted from Impeccable under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../ATTRIBUTION.md).

The single source of truth for animation decisions: whether to animate, how fast, what easing,
what technique, and how to keep it performant and accessible. Synthesizes emil-design-eng +
impeccable's motion craft. Use rendered inspection or interaction tests for motion and its fallback.

## 1. Should it animate at all — the frequency test

Start with the person's task and frequency of exposure. Use immediate state, focus and action
availability for recurring controls and keyboard routes. A short non-blocking cue can help
when someone needs to locate or understand the new state. Compare it with the static response
and remove it when it adds latency or distraction without doing that job.

Occasional navigation or a first presentation can justify more expressive timing. Check the
real repeated interaction before adding frequent hover, filtering or selection transitions.
For a prolonged or repeating effect, start by comparing the still treatment. A useful single
pass or on-demand demonstration may serve the same purpose with less distraction. Retain a
loop when it does work each time it can be seen and its controls preserve the reader's task.

## 2. The purpose test

Name the job the motion serves. Useful jobs include showing spatial continuity, explaining a
change, confirming an action, or expressing something distinctive in an open visual brief.
Content, status and actions must remain available without the effect. A motion choice succeeds
when it clarifies or supports that job in the context where people see it.

For an expressive scene, an anticipatory cue can explain where the next change will happen.
An overshoot, deformation or curved path earns its place when it conveys a character or material
response the audience should perceive. For direct manipulation, prioritize the person's current
input and permit retargeting. Compare the effect with the same complete state shown immediately.

## 3. Easing

Match the easing family to what's physically happening:

| Motion type | Easing |
|---|---|
| Entering the screen | ease-out |
| Moving or morphing between two states | ease-in-out |
| Hover response | ease |
| Constant-speed / looping | linear |
| Unclear / default case | ease-out |

Reuse the project’s curves when they fit. For a new motion system, these curves are possible tokens:

```css
--ease-out:    cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
```

Three interchangeable production ease-out curves (impeccable) — no bounce, deliberately
restrained ("bounce easing reads as dated and tacky" outside of true spring physics):

```css
--ease-out-smooth:   cubic-bezier(0.25, 1, 0.5, 1);   /* default */
--ease-out-snappy:   cubic-bezier(0.22, 1, 0.36, 1);  /* quicker perceived response */
--ease-out-confident: cubic-bezier(0.16, 1, 0.3, 1);  /* decisive, larger movements */
```

`ease-in` starts slowly and accelerates. Prefer a responsive start for direct feedback. Evaluate
an accelerating curve on exit or in a composed sequence by how it reads at normal speed.

## 4. Duration

Two overlapping tables — use impeccable's category buckets, cross-check against emil's component
examples:

**By purpose (impeccable):**

| Category | Duration | Examples |
|---|---|---|
| Instant feedback | 100–150ms | Button press, checkbox toggle, active state |
| State change | 200–300ms | Tab switch, filter apply, accordion |
| Layout change | 300–500ms | Panel resize, reflow, drag-drop settle |
| Entrance | 500–800ms | Modal/page-level reveal, first-run sequence |

**By component (emil):**

| Component | Duration |
|---|---|
| Button | 100–160ms |
| Tooltip | 125–200ms |
| Dropdown | 150–250ms |
| Modal / drawer | 200–500ms |

Treat these durations as starting points for a specific effect. In a proposal choose and report
exact timing when the project has a relevant token, a brief requires it, or a comparison has
made the choice meaningful. Favor a fast, perceptible reaction to input. Judge
when the result becomes available separately from the time it takes an effect to settle.
Compare quicker exit timing when an old surface is delaying the next action. For a staged
reveal, check that later elements remain visible and usable at the right moment.

## 5. Springs

Consider a spring when preserving velocity on interruption or giving a dragged object a
physical response is part of the job. A reversible transition can be enough for discrete
states. Test fast retargeting against the installed library or browser implementation.

## 6. Component-level principles

- **Buttons:** `:active { transform: scale(0.97) }` — a barely-perceptible press, not a bounce.
- **Scale entrances:** When a full grow-in obscures the origin or readability, try a small scale
  change and a fade. Choose the origin and extent that explain the transition.
- **Popovers scale from their trigger, not the viewport center** — origin-aware animation.
  `transform-origin: var(--radix-popover-content-transform-origin)` (or equivalent from your
  popover primitive). Modals are the exception — they're not spatially anchored to a trigger, so
  center-scale is correct for them.
- **Tooltips skip their open delay on subsequent hovers** within a short window (moving between
  adjacent trigger elements) — only the first hover in a sequence pays the delay.
- **Transitions over keyframes for dynamic/interruptible UI.** Keyframe animations run to
  completion and don't retarget cleanly if state changes mid-flight; CSS/JS transitions (and
  springs) interrupt and retarget smoothly. Reserve keyframes for animations that are genuinely
  fire-and-forget (a one-shot confetti burst, a loading spinner).
- **Blur to mask imperfect transitions.** When a transition between two states can't be made
  perfectly smooth (e.g., text content changing mid-animation), add a brief `filter: blur(2px)` at
  the midpoint to visually mask the imperfection. Keep blur radius under ~20px — anything larger
  reads as a distinct effect rather than a mask.
- **`@starting-style` for entry animation of newly-inserted elements** (no JS needed to trigger the
  "from" state on mount):
  ```css
  dialog[open] {
    opacity: 1;
    transition: opacity 300ms var(--ease-out);
    @starting-style { opacity: 0; }
  }
  ```
  Pair with `transition-behavior: allow-discrete` when transitioning `display`.

## 7. Transform mechanics

- `translateY()` percentage values are relative to the element's **own** size, not the viewport —
  `translateY(100%)` moves an element exactly its own height, useful for slide-in-from-edge
  patterns without hardcoding pixel values.
- `scale()` scales all children proportionally, including their borders and text — for a card that
  should scale its shadow/border differently than its content, scale a wrapper, not the card
  itself.
- 3D transforms (`rotateX/Y`, `perspective`) need a `perspective` value on the parent to render
  depth; without it 3D rotation looks like a 2D squash.
- `transform-origin` defaults to the element center — set explicitly whenever the animation should
  pivot from an edge or a trigger point (see popover rule above).

## 8. `clip-path` techniques

These patterns can work without an extra geometry wrapper. Measure paint and compositing on the target.

- **Hold-to-delete / progress reveal:** `inset(0 100% 0 0)` → `inset(0 0 0 0)`, animated on
  `mousedown`/`touchstart` hold, reversed on release before threshold.
- **Tab color transition:** clip a colored overlay layer with `inset()` synced to the active tab's
  bounding box instead of crossfading background colors.
- **Scroll image reveal:** `clip-path` driven by `animation-timeline: scroll()` — no IntersectionObserver needed.
- **Comparison sliders (before/after):** clip one image with a vertical `inset()` tied to a drag
  handle's x position. Check the resulting update cost while dragging.

## 9. Gesture / drag

- **Momentum-based dismissal:** compute velocity as `abs(distance) / elapsed_ms`; dismiss the
  element (rather than snap back) if velocity exceeds roughly **0.11 px/ms** at release, regardless
  of total distance traveled — a fast short flick should dismiss just as reliably as a slow long
  drag.
- **Damping at boundaries:** when a drag exceeds its natural range (rubber-band / overscroll),
  apply resistance proportional to overshoot distance rather than a hard stop — friction, not a
  wall.
- **Pointer capture:** call `setPointerCapture` on drag start so the gesture keeps receiving events
  even if the pointer leaves the element's bounding box mid-drag.
- **Multi-touch protection:** ignore a second touch point during an active single-finger drag
  gesture (guard against accidental pinch/second-finger interference).
- Prefer friction/damping over hard stops everywhere a drag can exceed its bounds — hard stops
  read as a bug, friction reads as physicality.

## 10. Performance

Start with transform and opacity where they preserve the intended behavior. Check actual
layout, paint and compositor behavior before attributing a delay to a property or library.
Use targeted profiling when motion contends with input or renders many elements.

CSS transitions, keyframes and the Web Animations API can offload eligible effects. WAAPI also
offers programmatic control for reversal or sequences. For a library, check its installed
version and the actual animated styles. Scope frequent drag values to the elements that need
them when cross-tree updates are costly.

For continuous effects with measurable work, check the offscreen, hidden-tab and teardown
paths. Stop unnecessary work and resume only when the effect is relevant and allowed to run.
An explicit pause should survive backgrounding or scrolling when the user returns.

## 11. Accessibility

Preserve content, action, focus and feedback with `prefers-reduced-motion: reduce`. A static
state or an unobtrusive cue can preserve meaning when spatial movement is removed. For
drag-only motion, provide an alternative control that completes the same task. Keep important
hover information available with keyboard and touch. Guard pointer-specific effects when
hybrid devices would otherwise preserve a hover state after tapping.

Apply the [motion accessibility contract](contracts/accessibility.md#motion) to content that
moves or updates while people use the page. Check that the paused and reduced-motion routes
both preserve access. For a staged entrance, test initial visibility and focus when the effect
is skipped or interrupted.

## 12. Stagger and cohesion

A stagger can help show sequence or rhythm. Keep it short at the point of use, especially
where later items are actionable. Keep the sequence interruptible as appropriate and preserve
access while it settles. Prefer the simpler simultaneous result when the order adds little.
Give the main state change visual priority. Supporting motion can share its timing when it
provides context. Compare the same data and actions in both variants. Where a chart transition
would help track an object, check that the object remains identifiable mid-transition.

## 13. Asymmetric timing

An exit can finish sooner than an entrance when users are ready to continue. A deliberate
hold interaction, if appropriate, needs visible progress, a way to cancel and an accessible
alternative. Check the immediate response after release or completion.

## 14. Review the affected motion

Exercise the trigger with the input modes people use. For state transitions, repeat or reverse
the action before the first effect settles. Check that the visual cue, actual state, available
actions and focus agree before and after interruption. Inspect the reduced-motion path.
For ongoing effects, verify that pause or stop is keyboard-operable and persists as intended.

Report the observed consequence, such as delayed access, dropped input, unclear origin,
discomfort or visual noise. Give the smallest change and the check that distinguishes it.
Timing and easing preferences can inform a suggestion when the observed effect is coherent.

## 15. Debugging

- Slow motion 2–5× via browser DevTools playback rate before judging any animation as "done."
- Chrome DevTools **Animations panel** to inspect actual timing/easing being applied, not just the
  authored CSS (catches cascade overrides).
- Verify on a real low-end device, not just a fast dev machine — jank that's invisible on an M-series
  laptop is common on mid-range Android hardware.

## Vocabulary

Translate a request about a felt effect into the closest mechanism when the distinction changes
the work. Use the [motion vocabulary](../../motion-review/reference/vocabulary.md) for terms and
close pairs.
