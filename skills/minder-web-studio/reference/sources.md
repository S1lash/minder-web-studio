# Design and Implementation Sources

Start with the current UI, project contracts and observed difficulty. Use a source when it
can settle an open question about the design or implementation. The kind of claim determines
the evidence: a standard for a requirement, project code and behavior for compatibility, and
observation of the task for a usability outcome.

Web Studio incorporates selected methods directly. [Art Direction](design-decisions.md#art-direction)
uses Taste Skill's subject and voice exercises when expression is open. [Polish Pass](../procedures/polish-pass.md)
uses Impeccable's task-first review. [Visual Explanations](visual-explanations.md) routes a
clear diagram question to a suitable representation and to Archify when its capabilities help.
Each source enters the step where it can change the result.

## Find candidates for an open decision

[UI UX Pro Max][promax] indexes alternatives, usage conditions and fallbacks. Search when a
specific decision could benefit from another candidate or a counterexample. State the
difficulty first. Search the question you want answered, such as how someone finds errors
after a failed submit. Translate or rephrase it as a few concrete English terms when useful.
Use the relevant domain, such as `ux` for recovery or `chart` for how to read data. General
descriptions and private project details add little to this kind of retrieval.

If Python 3 and a local reference checkout are available, the upstream search runs with the
standard library. Set the path to the actual checkout. On the personal installation the
conventional location is `~/.local/share/ui-ux-pro-max-reference`.

```sh
promax_checkout="$HOME/.local/share/ui-ux-pro-max-reference"
python3 -I -B "$promax_checkout/src/ui-ux-pro-max/scripts/search.py" \
  'error summary validation' --domain ux --max-results 3 --json
```

Read what job each candidate serves, what rules it out, and how its fallback works. Search
order reflects term matches. For example, a radar chart can rank above a line chart on a
time-series query. Its axes represent attributes, so rank cannot decide which chart fits.
Check consequential claims against the project or primary source. The upstream
[provenance index][provenance] can help locate the supporting material.

If the results miss the question, refine the terms when doing so could change the choice.
The [UX rows][ux-rows] and [chart rows][chart-rows] are also readable directly. When the lookup
adds little or is unavailable, continue with the project and another source that can answer.
For an open visual brief, a palette or composition can serve as a candidate. Apply the
[Art Direction](design-decisions.md#art-direction) checks and retain only the parts that earn
a role. Whole-system output bundles assumptions about audience, pattern, tokens and motion.

## Verify a standard or an implementation

These starting points illustrate how to pick a source by question.

| Open question | Starting point |
|---|---|
| What keyboard interactions or semantics should this control support? | Inspect the project's components and applicable [WCAG](https://www.w3.org/TR/WCAG22/) requirements. Consult [ARIA APG patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) for custom widgets. |
| How do people recover from errors in this kind of form? | Start with the [Forms Contract](contracts/forms.md#validation) and its sources, then exercise the actual submission and correction paths. |
| How is this component named or structured across established systems? | [Component Gallery](https://component.gallery/) links to real component specs. Compare anatomy and behavior with the project's version. |
| How does the project's animation API support interruption or easing? | Check the installed library and its current docs. For Motion, use [Motion.dev](https://motion.dev/). A specific implementation gap may warrant an example from [Transitions.dev](https://transitions.dev/), [Magic UI](https://magicui.design/), [SmoothUI](https://smoothui.dev/) or [Unlumen](https://ui.unlumen.com/). |
| Will a native browser feature work wherever this task is supported? | Check the project's browser targets against MDN compatibility data or [Modern Web Guidance](https://developer.chrome.com/blog/cross-browser-by-default). Verify the fallback when the feature carries essential behavior. |
| Can the chart or icon be implemented in the existing stack? | Start with the project's library. If a capability is missing, check a focused option such as [Bklit](https://bklit.com/) or [Hugeicons](https://hugeicons.com/) for behavior, integration cost and license. |
| Do agreed design decisions need a portable format? | [Google DESIGN.md](https://github.com/google-labs-code/design.md) is one possible carrier. Inspect the project's existing tokens and guides to determine what should be recorded. |

Use an available gallery or reference for a specific composition, interaction or visual
question. The [direction catalog](../directions/_catalog.md) supplies vocabulary when a live
gallery is unavailable. Check the source and its terms before reusing code or assets.

[promax]: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/a1f412b4217817b7a6425351b3e8611aa1c4489e/.claude/skills/ui-ux-pro-max/SKILL.md#L47-L65
[provenance]: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/a1f412b4217817b7a6425351b3e8611aa1c4489e/src/ui-ux-pro-max/data/data-provenance.json
[ux-rows]: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/a1f412b4217817b7a6425351b3e8611aa1c4489e/src/ui-ux-pro-max/data/ux-guidelines.csv
[chart-rows]: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/a1f412b4217817b7a6425351b3e8611aa1c4489e/src/ui-ux-pro-max/data/charts.csv
