# Minder Web Studio

A frontend authoring and design skill for Claude Code and Codex. It creates lightweight
reviews, recaps and explainers, and helps design and verify larger websites and interfaces.
It grounds the design in the task, compares material alternatives, and verifies the result.
The [studio](skills/minder-web-studio/SKILL.md) selects [specialists](skills/minder-web-studio/reference/sources.md#match-the-job)
for decisions that benefit from their original workflows. They remain separately installed.
Each project owns its [design system](skills/minder-web-studio/reference/design-system.md),
and the optional [component sources](skills/minder-web-studio/reference/component-sources.md)
cover multiple frameworks and native agent interfaces.
For consequential changes, the studio seeks an independent walkthrough and checks findings
against the running interface. A new session can resume from the project's selected work.

A small edit leaves a small diff. A consequential change carries a user scenario, design
decision, and observable check. Creative work can use an expressive visual language and
preserve meaningful content, navigation and fallbacks.

[Minder Publish](https://github.com/S1lash/minder-publish) is a supported delivery destination.
[Archify](https://github.com/tt-a1i/archify) can supply diagrams and interactive views.
Both integrations are optional. [Minder Harness](https://github.com/S1lash/minder-harness)
can host the skill as an independent package alongside the owner's other tools. The shared instructions select these capabilities when they
fit the request. [Authoring preferences](skills/minder-web-studio/reference/authoring-preferences.md)
describe the optional local profile.

## Install

### Claude Code

Check out the desired release. Run the installer from its root with Node 22 or later:

```sh
node scripts/install-claude.mjs
```

Open a fresh session. Invoke `/minder:web-studio` for authoring and interface work or
`/minder:web-studio:motion-review` for a focused motion review. The installer uses
`CLAUDE_CONFIG_DIR` when set. It writes the Claude entries from the portable skills and
installs their relative resources together.

Run one installation mode per runtime.

### Codex

Clone the repository to a stable location. From the checkout root on macOS or Linux:

```sh
mkdir -p "$HOME/.agents/skills"
ln -s "$(pwd -P)/skills/minder-web-studio" "$HOME/.agents/skills/minder-web-studio"
ln -s "$(pwd -P)/skills/motion-review" "$HOME/.agents/skills/motion-review"
```

In PowerShell from the checkout root:

```powershell
$skillHome = Join-Path $HOME '.agents/skills'
New-Item -ItemType Directory -Path $skillHome -Force | Out-Null
foreach ($skill in @('minder-web-studio', 'motion-review')) {
    New-Item -ItemType Junction -Path (Join-Path $skillHome $skill) -Target (Join-Path (Get-Location).Path ('skills/' + $skill))
}
```

Invoke `$minder-web-studio` or `$motion-review`. The checkout contains the shared instructions,
resources and helper scripts. Use Node 22 or later for the helper and maintainer checks.

## Update

Switch the shared checkout to the desired release. Run `node scripts/install-claude.mjs`
again for Claude Code and keep the Codex links aimed at the shared checkout. Start fresh
sessions to pick up the version. For Claude, `node scripts/install-claude.mjs --check`
verifies the current entries and installed package contents against the checkout.

## Project state and verification

Follow the target project's storage rules. The personal project index and design memory are
optional. See the [pipeline](skills/minder-web-studio/reference/pipeline.md) for the working
contract and [maintainer notes](docs/README.md) for tests.
For bounded source discovery, use `node scripts/context.mjs crawl <project-directory> --summary`
from the package root. The full crawl retains detailed literal evidence for investigation.

The original work is licensed under [MIT](LICENSE). See [Attribution](ATTRIBUTION.md) for
the license and notice files associated with adapted material.
