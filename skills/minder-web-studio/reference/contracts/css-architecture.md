# CSS Architecture

> Adapted from Modern Web Guidance under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../../ATTRIBUTION.md).

## Cascade Layers
- Use `@layer` for explicit cascade priority zones when building from scratch:
  ```css
  @layer reset, base, theme, components, utilities;
  ```
- Declared upfront — order of `@layer` declarations determines priority, not source order.
- Use `:where()` within layers to keep specificity intentional, not incidental.

## Modern Selectors
- Use `:has()` for parent styling that follows a child state, such as `.card:has(img)`.
  For validation, style the project's actual feedback state. Consider `:user-invalid` where
  native timing fits the [forms contract](forms.md#validation) and target browsers.
- `:is()` or `:where()` instead of duplicating selector lists. `:is()` takes highest specificity of its arguments; `:where()` is always zero specificity.
- `@scope` for component-scoped styles without specificity race conditions — prefer over deep `:not()` chains.

## Layout Patterns
- **Anchor positioning** for tooltips, popovers, dropdowns spatially tethered to a trigger: `anchor-name` + `position-anchor` + `position-area`. Feature-detect with `@supports (anchor-name: --x)`.
- **Subgrid** for aligning grandchildren to grandparent grid tracks (e.g., card content aligning across a card grid).
- Never `grid-auto-flow: dense` on interactive content — it breaks keyboard tab order.
- `popover` attribute for non-modal transient UI (menus, tooltips); `<dialog>.showModal()` for modals.
- Check target browser support and the interaction fallback before relying on a platform feature
  for the only way to complete an action.

## Global Rules
- Apply reviewed reset and box-sizing rules at the appropriate scope. Check native controls,
  embedded components and cascade layers affected by a reset.
- Forced Colors Mode: `@media (forced-colors: active)` fallbacks. Never rely on `box-shadow` for borders (invisible in FCM).
