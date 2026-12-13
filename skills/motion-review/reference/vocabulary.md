# Motion Vocabulary

## Entrances / Exits

- **Fade in/out** — opacity transition only, no movement or scale.
- **Slide in/out** — enters/exits by translating along one axis from off-canvas or off-element.
- **Scale in/out** — enters/exits by scaling from a smaller (or larger) size toward 100%.
- **Zoom in/out** — scale change combined with fade, usually more pronounced than a subtle scale-in.
- **Grow/shrink** — scale-based entrance/exit anchored to a specific origin point (see origin-aware
  animation), commonly used for popovers and menus.
- **Reveal** — content becomes visible via a clip or mask edge moving across it, not via opacity.
- **Wipe** — a directional reveal/hide using a hard edge (often `clip-path`) sweeping across the
  element.
- **Collapse/expand** — height or a clip-path animates to show/hide content, used for accordions.
- **Unfold** — an expand that also implies a spatial origin, like paper unfolding from a point.
- **Peel** — an exit where an element appears to lift and detach from a surface, often with a
  slight rotation.
- **Dissolve** — a fade that implies granularity or texture, not just opacity (often via blur + fade).
- **Materialize** — entrance suggesting that an element assembles or comes into focus.
- **Pop in** — a fast, slightly overshooting scale-in, typically spring-driven.
- **Cascading entrance** — multiple elements enter in sequence via stagger, not simultaneously.

## Sequencing / Timing

- **Stagger** — successive elements start their (identical) animation with a small fixed delay
  between each, so a group appears to ripple in rather than pop together.
- **Choreography** — the deliberate ordering and timing relationship between multiple animations
  in one sequence (which element moves first, what waits for what).
- **Orchestration** — same as choreography at a larger scale — coordinating an entire page-load or
  multi-step flow's motion as one composed sequence.
- **Delay** — a fixed pause before an animation starts, distinct from duration.
- **Sequencing** — animations run one after another, each starting when the previous finishes.
- **Parallel animation** — multiple animations run simultaneously on different elements or
  properties.
- **Debounced animation** — an animation trigger waits for input to settle before firing, avoiding
  re-triggering on every rapid change.
- **Perceptual duration** — the felt length of an animation, which is not linear with its actual
  duration — easing curve and distance both change how long a motion "feels."
- **80ms threshold** — the rule of thumb that any state change completing within ~80ms reads as
  instantaneous because the brain buffers sensory input over that window; below it you don't need
  to animate at all.

## Movement / Transforms

- **Translate** — pure positional movement along x/y/z, no scale or rotation.
- **Pan** — a translate applied to a larger canvas/background relative to a fixed viewport.
- **Rubber-banding** — content resists past its natural boundary with increasing friction, then
  snaps back — the iOS overscroll feel.
- **Overshoot** — motion goes slightly past its target value before settling, implying momentum
  (often spring-driven).
- **Bounce** — overshoot that oscillates more than once before settling; heavier-handed than a
  single overshoot.
- **Squash and stretch** — an object deforms (widens/flattens on impact, elongates on launch) to
  sell weight and elasticity; classic animation principle, used sparingly in UI (button press,
  drop-target landing).
- **Anticipation** — a small motion in the opposite direction before the main motion, to telegraph
  what's about to happen (a button dipping slightly before it launches something).
- **Follow-through** — secondary elements or parts continue moving briefly after the main motion
  stops, implying they're attached but not perfectly rigid.
- **Momentum** — motion continues after the triggering input ends, decelerating naturally (used in
  drag/swipe dismissal, calculated from velocity).
- **Damping** — the rate at which oscillation or overshoot decays to rest; higher damping settles
  faster with less bounce.
- **Inertia** — the sense that an element resists starting or stopping instantly, tying its motion
  to a simulated mass.
- **Origin-aware animation** — a transform's origin point (`transform-origin`) is set to match
  where the interaction physically started (the trigger element), not a fixed point like center.
- **Transform-origin** — the CSS property controlling the pivot point for `scale`/`rotate`
  transforms; central to origin-aware animation.

## Transitions Between States

- **Crossfade** — two states swap by fading one out while fading the other in, simultaneously, with
  no shared identity between them.
- **Morph** — one shape/element transforms continuously into another, implying it's the *same*
  object changing form (not two objects swapping).
- **Shared-element transition** — an element that exists in both the "before" and "after" view is
  animated as a single continuous object moving/resizing between the two layouts (e.g. a thumbnail
  expanding into a detail view), rather than two independent elements crossfading.
- **Layout animation** — when a DOM/layout change occurs (item added/removed/reordered in a list),
  the *other* affected elements animate to their new positions instead of jumping — the reflow
  itself is what's animated, generally via FLIP technique.
- **FLIP technique** — First-Last-Invert-Play: measure an element's start and end position, apply
  an inverse transform to make it appear frozen at "first," then animate that transform away —
  achieves layout animation using only GPU-friendly transforms.
- **View transition** — a browser/framework-native API (`document.startViewTransition` /
  `animation-timeline`) that automatically crossfades or morphs between two DOM states without
  manual FLIP math.
- **Direction-aware transition** — the transition's direction (slide left vs. right, for example)
  is derived from the navigational direction the user took (forward vs. back), not fixed.
- **State machine transition** — a transition explicitly tied to named states (idle → loading →
  success/error), each with its own defined enter/exit motion, rather than one generic fade.

## Scroll

- **Scroll-driven animation** — an animation's progress is tied directly to scroll position rather
  than to time (via `animation-timeline: scroll()` or a scroll-linked library), so it scrubs back
  and forth with the user.
- **Parallax** — background and foreground layers move at different rates during scroll, implying
  depth.
- **Scroll-triggered reveal** — an animation fires once when an element crosses a scroll threshold
  (e.g. enters the viewport), then plays independently of further scroll (time-driven, not
  scroll-driven).
- **Pinning / scroll-jacking** — an element is fixed in place while the page continues to scroll
  underneath or around it, often used to extend a scene across more scroll distance than its own
  height.
- **Sticky reveal** — an element becomes `position: sticky` and reveals or changes as it reaches
  the top/bottom of its container.
- **Scroll-snap** — the viewport snaps to defined points along the scroll axis rather than
  resting anywhere.
- **Scrubbing** — the scroll-driven equivalent of dragging a video timeline — animation progress
  is a direct, reversible function of scroll offset.

## Feedback / Interaction

- **Micro-interaction** — a small, contained animation triggered by a single user action (like,
  toggle, save) that gives immediate feedback, usually under a second total.
- **Press state** — the visual/motion feedback while a control is actively held down, typically a
  slight scale-down (`scale(0.97)`) to imply physical depression.
- **Hover state** — feedback that appears while a pointer rests over an element.
- **Ripple** — feedback that expands outward from the point of contact, most associated with
  Material Design's touch feedback.
- **Shake / wiggle** — a rapid short back-and-forth rotation or translation used to signal an error
  or invalid input, borrowing the "no" head-shake gesture.
- **Pulse** — a rhythmic scale or opacity oscillation used to draw attention to an element without
  full-blown looping animation (e.g. a notification dot).
- **Nudge** — a small, single, non-repeating movement used to draw attention once (a subtle bounce
  on an unread item).
- **Haptic-adjacent motion** — visual motion designed to substitute for physical haptic feedback on
  devices without vibration, timed to feel like a "click" even though it's silent.
- **Drag feedback** — visual response while an element is being dragged (elevation/shadow increase,
  slight rotation, scale), distinct from the drop/release animation.
- **Elastic drag** — a drag interaction where the dragged element resists and stretches rather than
  moving 1:1 with the pointer, especially near boundaries (related to rubber-banding).

## Easing

- **Ease-out** — starts fast, decelerates into the resting state; the default for anything
  entering or appearing, because it reads as arriving under its own momentum and settling.
- **Ease-in** — starts slow, accelerates toward the end; reads as sluggish when used on anything
  the user is actively watching respond to their input — reserve for exits the user isn't focused
  on, or avoid on UI entirely.
- **Ease-in-out** — slow start and slow end with acceleration in the middle; used for movement or
  morphing where the element is neither purely appearing nor disappearing.
- **Linear** — constant velocity throughout; correct for continuous/looping motion or for motion
  that should feel mechanical/deliberate rather than organic (e.g. a slow hold-to-delete fill).
- **Custom cubic-bezier** — an author-defined easing curve (four control points) used instead of
  the CSS keyword defaults, which are widely considered too weak/generic for production-feel UI.
- **Asymmetric easing** — the entrance and exit of the same element use *different* curves (and
  usually different durations), because arriving and leaving are not the same felt experience.
- **Standard/material easing** — a small named set of pre-defined curves (from a design system like
  Material Design) applied consistently across a product for cohesion.
- **Snappy easing** — an ease-out curve weighted toward finishing quickly, used for confident,
  low-latency-feeling system responses.

## Springs

- **Spring animation** — motion modeled on a physical spring (mass, stiffness, damping) instead of
  a fixed duration/curve; naturally interruptible and re-targetable mid-flight.
- **Stiffness** — how strongly a spring pulls toward its target; higher stiffness = faster, snappier
  motion.
- **Damping** — how quickly a spring's oscillation settles; low damping = more visible bounce,
  high damping = a critically-damped, bounce-free settle.
- **Bounce (spring parameter)** — a normalized 0–1 parameter (in frameworks like Framer Motion)
  controlling how much overshoot a spring exhibits; subtle values (0.1–0.3) read as lively without
  being cartoonish.
- **Critically damped spring** — a spring tuned to reach its target as fast as possible with no
  overshoot at all — the "no bounce" spring, useful when bounce would look unserious.
- **Velocity-aware spring** — a spring that inherits the current velocity of an interrupted
  animation or gesture (like a released drag) so the motion continues naturally instead of
  snapping to a new curve.
- **Gesture-driven spring** — a spring whose target or velocity is continuously updated by an
  in-progress user gesture (drag, swipe), rather than fired once at a discrete trigger.

## Looping / Ambient

- **Loop** — an animation that repeats indefinitely, typically used for loading indicators or
  ambient background motion.
- **Ambient animation** — continuous, low-attention motion in the background of an interface
  (subtle gradient drift, slow parallax) meant to add life without demanding focus.
- **Marquee** — text or content scrolls continuously and repeats seamlessly, usually to fit
  overflowing content in a fixed-width space.
- **Skeleton shimmer** — a loading placeholder with a light band sweeping across it to imply
  content is being fetched, preferred over a spinner for perceived-performance reasons.
- **Breathing animation** — a slow, subtle scale or opacity pulse suggesting something is "alive"
  or actively listening/recording (e.g. a voice-input indicator).
- **Spinner** — a looping rotation indicating indeterminate loading progress; generally the weakest
  option compared to a skeleton, which telegraphs the shape of the content to come.
- **Progress animation** — a determinate loop or fill that communicates how much of a task is
  complete, distinct from an indeterminate spinner.

## Polish / Effects

- **Blur-to-mask** — deliberately blurring an element briefly during a transition (typically under
  ~20px) to visually hide an imperfect intermediate state, most useful on transitions that don't
  interpolate cleanly.
- **Number ticker / count-up** — a numeric value animates by incrementing/decrementing through
  intermediate values rather than jumping straight to the new number.
- **Tabular numbers** — a typographic technique (not itself motion, but load-bearing for good
  number tickers) where digits are fixed-width so a changing number doesn't visually jitter in
  width as it animates.
- **Text morph** — one string of text transitions into another via per-character or per-line
  animation, rather than a plain crossfade of the whole block.
- **Line drawing** — an SVG stroke appears to draw itself using `stroke-dashoffset` animation from
  fully-hidden to fully-visible.
- **Gradient animation** — a background or text gradient's position/angle animates, often used for
  ambient branding moments (loading states, hero accents).
- **Glow/highlight pulse** — a box-shadow or outline briefly intensifies to draw attention to a
  just-changed or newly-focused element.
- **Confetti / celebration burst** — a one-off, high-energy particle animation reserved for rare
  success/completion moments — the textbook example of motion earned by infrequency.
- **Cursor-follow effect** — an element's position or transform is driven continuously by pointer
  position rather than by a discrete trigger.

## Performance

- **Compositor-only animation** — an effect that updates on the compositor without requiring layout or paint
  on each frame. Transform and opacity are common candidates.
- **Layout thrash** — repeated forced synchronous layout recalculation, often caused by
  interleaving geometry reads and writes.
- **Paint** — the browser step (more expensive than compositing) triggered by properties like
  `box-shadow`, `background-color`, or `border` changing every frame.
- **Off-main-thread animation** — an animation (CSS transitions/animations, WAAPI) that continues
  running smoothly even if the JS main thread is busy, unlike animations driven by
  `requestAnimationFrame` or JS-computed styles.
- **WAAPI (Web Animations API)** — the browser-native JS API for driving animations with CSS-level
  performance while retaining programmatic control (play/pause/reverse/seek).
- **Hardware acceleration** — work offloaded to hardware, such as compositor updates on the
  GPU. Inspect the actual browser path when it affects a performance claim.
- **Frame budget** — the ~16ms window per frame (at 60fps) an animation has to compute and render
  before it's visibly dropped; a common target figure for judging animation performance headlessly.

## Principles to Know

- **12 principles of animation** — the classic Disney animation principles (squash & stretch,
  anticipation, follow-through, ease-in/ease-out, etc.) that still govern what reads as "alive"
  motion, adapted from film animation into UI.
- **Motion hierarchy** — the idea that not everything in a view should animate with equal weight;
  primary actions get more deliberate motion, secondary/ambient elements get less or none.
  Consistent emphasis helps this hierarchy read across a flow.
- **Reduced motion (accessibility)** — the practice of honoring `prefers-reduced-motion` by
  reducing (not necessarily eliminating) movement-heavy animation, typically dropping
  translation/scale/parallax while keeping opacity/color changes.
- **Perceived performance** — the principle that well-placed motion (skeletons, optimistic UI,
  progress feedback) can make an interface *feel* faster even when actual load time is unchanged.
- **Motion as feedback vs. motion as decoration** — the core distinction this whole review posture
  is built on: motion earns its place by communicating something (state, causality, feedback);
  decorative motion earns scrutiny when it competes with the task.

## Disambiguation — close pairs

These are the pairs that get confused most often; use this when a felt description could map to
either.

- **Morph vs. crossfade vs. shared-element transition** — crossfade swaps two *unrelated* elements
  by opacity alone (no continuity implied). Morph implies *one* element continuously changes shape
  into another form. Shared-element transition is the layout-level version of morph: a single
  element that exists in two different layouts (list thumbnail → detail hero image) is animated as
  one continuous object moving/resizing between them, rather than two elements crossfading.
- **Layout animation vs. shared-element transition** — layout animation (via FLIP) is about
  *siblings* repositioning when one is added/removed/reordered in a list. Shared-element transition
  is about *one specific element* persisting across a navigation/view change. They often combine
  (a list reorders via layout animation while a clicked item becomes a shared-element transition
  into detail view) but describe different things.
- **Clip-path animation vs. mask** — both hide part of an element, but `clip-path` defines a hard
  geometric boundary (a shape with a crisp edge, GPU-cheap, good for wipes/reveals) while a CSS
  `mask` can use gradients/images for soft, partial-opacity edges (more expensive, better for
  feathered/gradient reveals). If the description involves a hard edge sweeping across → clip-path;
  if it involves a soft fade-out edge or an image-shaped cutout → mask.
- **Parallax vs. scroll-driven animation** — parallax is a specific *effect* (layers moving at
  different rates). Scroll-driven animation is the *mechanism* (any animation whose progress is
  tied to scroll position) — parallax is one thing you can build with that mechanism, but so are
  scroll-triggered reveals, scrubbing, and pinning.
- **Spring vs. easing curve** — an easing curve (`cubic-bezier`) always completes in a fixed,
  predetermined duration and cannot be interrupted mid-flight without a jump. A spring is
  physics-simulated, has no fixed duration (it settles when the physics says so), and can be
  smoothly interrupted/retargeted because it carries velocity. Reach for spring when the
  interaction is a live gesture (drag) or needs interruptibility; reach for an easing curve for
  deterministic, one-shot UI feedback.
- **Stagger vs. sequencing** — stagger applies the *same* animation to *multiple* elements with a
  small offset between starts (a group entrance). Sequencing chains *different* animations (or
  different elements' animations) so each one starts only when the prior finishes — a stagger is
  usually overlapping, sequencing usually is not.
- **Ripple vs. pulse** — ripple originates from a point of contact and expands outward once
  (touch/click feedback). Pulse is a rhythmic, often repeating, scale/opacity oscillation applied
  to the whole element to draw attention, not tied to a contact point.
