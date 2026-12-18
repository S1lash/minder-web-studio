# Color Reference

> Adapted from Impeccable under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../ATTRIBUTION.md).

Start with existing roles and the actual design intent. Consider hierarchy, interaction states,
data semantics, the material or imagery and the audience's color conventions.

## Build or extend roles

Use the project's color representation. For a new palette, OKLCH offers useful approximate
perceptual axes for adjusting lightness, chroma and hue. Equal parameter values do not establish
equal rendered luminance, contrast or gamut. Check target browser support and resultant colors.
Neutral tints, a quiet background with an accent, a broader semantic palette or expressive
color coverage can all fit different tasks.

Compare coverage of dominant, supporting and emphasis roles when a new direction is open.
Derive candidates from authorized subject materials, imagery, brand guidance and context.
Check how they distinguish the content, actions and states. A familiar palette or a less
familiar alternative can both earn a place.

## Verify contrast and states

Apply the applicable [accessibility contract](contracts/accessibility.md#color--contrast).
Give status and action cues beyond color. For data graphics, check separation of values,
labels and accessible information. The static helper can check declared supported pairs.
Actual rendering is needed for dynamic backgrounds, overlays and context-dependent states.
Use the [verification procedure](pipeline.md#verification).

## Themes

Use the active semantic roles across themes. A dark variant may need a different surface depth
ramp or accent chroma depending on rendering and contrast. Check focus, disabled, validation
and overlay states. The [dark mode contract](contracts/dark-mode.md) owns theme selection
and persistence.
