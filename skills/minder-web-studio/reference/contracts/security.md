# Security Baseline

> Adapted from Modern Web Guidance under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../../ATTRIBUTION.md).

Trace where user, API and model data enter the rendered result. Use text APIs for text.
If the feature accepts rich markup, use the project's reviewed sanitization and insertion
path. Apply escaping appropriate to the destination when generating a static file.
[OWASP output handling](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

Keep code and assets compatible with the deployed content security policy. Attach handlers
from approved scripts. For cross-window messaging, use the expected origin and validate
the sender and message before taking action. Use the existing session and cookie controls.
[Content security policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) · [Window messaging](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage)

Inspect the final artifact and bundle before transfer. Include only the intended material
and assets. Check interactions and resource requests under the relevant serving policy.
