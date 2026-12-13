# Minder Publish Delivery

Minder Publish owns instance selection, access, expiry, stable links, updates and upload.
Use the installed Minder Publish skill or supported CLI or MCP when the user requests delivery there. A request to prepare a page for Publish can stop at a verified local artifact. Claude Code commonly exposes `/minder:publish` and Codex `$minder-publish`.
Read the skill's transport reference for this session. An already active Publish workflow can
take the finished artifact directly.

For a self-contained HTML page, use the file route. For a built static bundle with linked
assets or pages, identify the entry and use the site route. Inspect the actual files to be
sent. Keep authoring drafts, local preferences and private evidence out of the delivery
manifest. The local CLI supports preflight and an expected manifest digest. The connected
MCP can handle supported inputs using its own transfer rules.

Resolve the intended audience at delivery. For an existing publication, use its identity
and current revision and preserve omitted policy. Return the server's stable link, access,
and relevant expiry. Continue locally when a connector is unavailable and surface the
specific delivery gap.

[Minder Publish](https://github.com/S1lash/minder-publish)
