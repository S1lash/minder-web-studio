# Typography Reference

> Adapted from Impeccable under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../ATTRIBUTION.md).

Use when type affects reading, hierarchy or identity. Start with the project's established roles,
actual content, languages, devices and reading conditions.

## Select roles and families

Give headings, body, labels, numbers and metadata useful roles. One family can be sufficient.
When combining families, choose a meaningful distinction such as reading versus display, width,
stroke character or tabular numerals. Check glyph coverage, licensing, legibility, loading cost and
fallback metrics. System fonts and familiar families can be excellent choices.

Reuse coherent role tokens. For a new scale, a modular ratio such as 1.25 or 1.5 can help explore
separation between levels. Adjust individual roles where content, controls, locale or the existing
system warrants it. Dense applications can use additional sizes.

## Reading and responsive behavior

A measure around 45–75 characters and a comfortable line height can be useful starting points for
prose in some languages. Tables, captions, navigation and other scripts need their own check. Use
weight, spacing and position with size to communicate hierarchy.

Responsive sizes can use rem-based limits, fluid interpolation or breakpoints. Check affected
widths and enlarged text, including long translated labels and wrapping headings.
Apply [accessibility](contracts/accessibility.md#pointer-targets-and-reflow). Use text wrapping
features where supported and meaningful. Inspect dark and forced-colors themes before adjusting
the chosen face and density.

## Loading and fallback

Where a webfont creates a meaningful loading or layout problem, compare a system fallback and
verify rendering while the font is unavailable. A metric-adjusted fallback is one option:

```css
@font-face {
  font-family: "BrandFont Fallback";
  src: local("Arial");
  size-adjust: 105%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}
```

These values illustrate the mechanism. Calculate them from the actual two faces before use.
Choose the loading strategy by content, project performance contract and tested result.
