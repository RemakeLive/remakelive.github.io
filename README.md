# remakelive.github.io
RemakeLive project links and compatibility routes for RemakeLive Studio

The Pages workflow serves the original signed updater feeds at their original paths.
It builds from the pinned public Pages commit, without copying release assets into
this repository. With the repository variable `STUDIO_LIVE=true`, run the workflow
to replace legacy HTML entry points with same-origin links to RemakeLive Studio.
Queries and fragments stay in the browser. The old assets remain available for
clients using cached HTML. Each project still publishes its own Pages site.

The live build drops the archived sitemap. Both 404 pages are excluded from
indexing and link to Studio. The root robots file points at the current sitemap.
