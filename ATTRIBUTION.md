# Attribution and third-party notices

The original Minder Web Studio work is available under the [MIT License](LICENSE).
The adapted material identified below carries its applicable upstream terms. The upstream
license and notice files are included with this distribution.

| Source revision | Material adapted in Minder Web Studio | Upstream terms |
| --- | --- | --- |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) | Subject and content direction in the design decisions, copy and visual review guidance. | [Apache-2.0](LICENSES/anthropic-frontend-design.txt) |
| [Emil Kowalski's skills](https://github.com/emilkowalski/skills/tree/f76beceb7d3fc8c43309cefad5a095a206103a4e) | Easing and behavior guidance in the motion reference and Soft direction, terms in Motion Vocabulary. | [MIT](LICENSES/emil-kowalski-skills.txt) |
| [Impeccable design guidance](https://github.com/pbakaus/impeccable/tree/44c27a72af98394c32691ba79358811bff86bde6) and [critique](https://github.com/pbakaus/impeccable/tree/d5d8b7526ed8818e8715ae446ed60dc3d949c900) | Motion, type, color, layout, direction vocabulary and task-first polish guidance. | [Apache-2.0](LICENSES/impeccable.txt), [upstream notice](LICENSES/impeccable-NOTICE.md) |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0) | Design dials, layout references, composition vocabulary and the subject-specific direction exercise. | [MIT](LICENSES/taste-skill.txt) |
| [Trystan Sarrade's design-system prompts](https://github.com/Trystan-SA/claude-design-system-prompt/tree/3c3ddb07d7aa3fef051d83608596470c95cfd8fe) | Discovery, aesthetic direction, variations, tweakable review, polish procedures and a color seed example. | [MIT](LICENSES/trystan-procedures.txt) |
| [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance/tree/13b2c44d266ce7a317cdc424da050fab1cef845c) | CSS and interaction contracts, compatibility and scenario verification. | [Apache-2.0](LICENSES/modern-web-guidance.txt) |

The kit builds on the independent work above through revised instructions, examples and
task-based routing. The Impeccable notice is preserved as an upstream record. The extension,
bundled fonts, consent module and other tools named in that notice are outside this distribution.
[OpenAI Product Design](https://github.com/openai/plugins/blob/main/plugins/product-design/skills/design-qa/SKILL.md)
informs how Minder Web Studio compares reference captures.

## Applied source notices

Apache-licensed adaptations carry visible change notices in the affected instructions.
The new material in this repository is offered under MIT. Upstream material retains its
applicable terms and the included attribution files apply when redistributing it.

- Anthropic Frontend Design contributes subject and content direction to
  [design decisions](skills/minder-web-studio/reference/design-decisions.md),
  [copy](skills/minder-web-studio/reference/copy.md), and
  [visual critique](skills/minder-web-studio/reference/anti-slop.md).
- Impeccable's [animate](https://github.com/pbakaus/impeccable/blob/44c27a72af98394c32691ba79358811bff86bde6/skill/reference/animate.md),
  [layout](https://github.com/pbakaus/impeccable/blob/44c27a72af98394c32691ba79358811bff86bde6/skill/reference/layout.md),
  [typeset](https://github.com/pbakaus/impeccable/blob/44c27a72af98394c32691ba79358811bff86bde6/skill/reference/typeset.md),
  and [colorize](https://github.com/pbakaus/impeccable/blob/44c27a72af98394c32691ba79358811bff86bde6/skill/reference/colorize.md)
  inform the corresponding [Web Studio references](skills/minder-web-studio/reference/).
  The later critique informs the [polish pass](skills/minder-web-studio/procedures/polish-pass.md).
- Modern Web Guidance contributes to the [implementation contracts](skills/minder-web-studio/reference/contracts/).
  Linked standards and articles remain separate references.

## Optional integrations

- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/a1f412b4217817b7a6425351b3e8611aa1c4489e)
  provides optional search through its separately installed upstream code and data.
- [Archify](https://github.com/tt-a1i/archify) can be installed separately for diagrams and viewers.
  Review the exact version's license and the terms of fonts, marks and other embedded assets
  before distributing its rendered output.
- [Minder Publish](https://github.com/S1lash/minder-publish) handles delivery through its existing
  CLI or connector. Minder Web Studio ships instructions for that interface.

The distributed samples use authored HTML and synthetic content. Each separately installed
tool is distributed under its own license.
The [component sources](skills/minder-web-studio/reference/component-sources.md) link to
public provider workflows and documentation. A selected provider's code and assets carry
their own applicable terms.
