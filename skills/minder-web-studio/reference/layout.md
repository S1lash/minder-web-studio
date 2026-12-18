# Layout Reference

> Adapted from Impeccable under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../ATTRIBUTION.md).

Use layout to communicate grouping, importance and the path through a task. Read existing
spacing and component tokens before introducing new values.

## Rhythm and hierarchy

A repeatable spacing scale helps maintain consistency. A 4px-derived progression is one possible
starting point. Respect the active system and introduce a new token when a repeated constraint
earns one. Use proximity within a group and separation between groups according to content and
space.

Check hierarchy with actual words and actions. A blurred view can reveal competing visual
signals. Importance can also come from position, weight, language and grouping. Dense comparison
roles may intentionally have comparable size. Verify the reader's first correct action,
comparison or understanding in the task.

## Layout primitives

Use flow, flex or grid according to the relationships between elements and the codebase.
Flex can suit a row or stack. Grid can coordinate axes. Use gap for sibling rhythm where the
layout supports it and margin for other relationships. For responsive cards, compare a pattern
such as this with the actual content and narrow widths:

```css
grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
```

Preserve reading and focus order when visual placement changes. Check long content, narrow
widths, zoom, keyboard access and any necessary two-dimensional scroll region.

## Layering

Reuse the project's layer conventions. For repeated overlapping controls, define semantic
positions for dropdowns, sticky navigation, overlays, dialogs and feedback. The actual stacking
contexts, top layer and portal behavior determine the outcome. Check the overlay against
relevant neighbors and its focus path in the real interface.
