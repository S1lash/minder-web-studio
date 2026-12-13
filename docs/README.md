# Minder Web Studio Maintainer Notes

Read the [architecture](ARCHITECTURE.md) and the active [skill](../skills/minder-web-studio/SKILL.md)
before changing behavior. Extend the guidance at the point where an agent needs the decision.
State when a reference applies and when it loses to the project's established contracts.

## Verifying a change

- Run `node scripts/lint.mjs --test` from the checkout with Node 22 or later. The regressions
  exercise the public CLI, supported contrast roles, literal accessibility signals, scoped
  token evidence and the personal index.
- Run `node eval/browser/walkthrough.mjs` in a Node environment with Playwright and Chromium.
  Set `MINDER_WEB_STUDIO_PLAYWRIGHT` to the module directory when Playwright is available outside
  this checkout. Set `MINDER_WEB_STUDIO_CHROMIUM` when using a specific Chrome executable. The
  fixture runs over loopback and checks route state, review scope and blocked activation of
  an unavailable action via keyboard and pointer. Deliberately broken variants calibrate the checks.
- In fresh Claude Code and Codex sessions, use a small selection from
  `eval/golden-briefs/`. Supply the same user brief and fixtures to the current release and
  candidate when an important decision changes. Keep the expected technique and rubric with the reviewer.
  Check that a narrow edit remains narrow, a plausible proposal can be declined, combined
  mechanisms share state, and a requested artifact receives the right scope. Record the
  version, entry point, relevant observations and anything not exercised.
