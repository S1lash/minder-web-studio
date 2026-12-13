# Minder Web Studio

A frontend authoring and design skill for Claude Code and Codex. It creates lightweight
reviews, recaps and explainers, and helps design and verify larger websites and interfaces.
It grounds the design in the task, compares material alternatives, and verifies the result.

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

Check out the desired release. Add its checkout as the marketplace and install the plugin.

```
/plugin marketplace add /absolute/path/to/checkout
/plugin install minder-web-studio@minder-web-studio-marketplace
```

Invoke `/minder-web-studio:minder-web-studio` or the short `/minder-web-studio` alias when that
name is free. For a focused motion audit or vocabulary question use
`/minder-web-studio:motion-review`.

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

Switch the shared checkout to the desired release. Refresh the local marketplace and use
`/plugin update minder-web-studio@minder-web-studio-marketplace` in Claude Code. Start fresh Claude Code
and Codex sessions to confirm the new version is loaded. If more than one frontend design
skill is active, invoke Minder Web Studio explicitly for predictable routing.

## Project state and verification

Follow the target project's storage rules. The personal project index and design memory are
optional. See the [pipeline](skills/minder-web-studio/reference/pipeline.md) for the working
contract and [maintainer notes](docs/README.md) for tests.

The original work is licensed under [MIT](LICENSE). See [Attribution](ATTRIBUTION.md) for
the license and notice files associated with adapted material.
