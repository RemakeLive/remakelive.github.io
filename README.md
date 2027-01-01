# RemakeLive

[remakelive.github.io](https://remakelive.github.io/) is the organization homepage and a compatibility host for previous Studio releases.
The Vue homepage is compiled by Vize, styled with WindRust and component CSS, and prerendered at build time. Its project links work without JavaScript.

## Development

Use Node 24 or 26 and npm. The WindRust packages come from the project's pinned GitHub release and are integrity-checked by the lockfile.

```sh
npm ci --allow-remote=root
npm run dev
```

Run `npm run build` for a static site in `dist/` and `npm run preview` to serve it.
Edit `src/projects.js` to keep the directory in sync with the [organization profile](https://github.com/RemakeLive/.github/blob/main/profile/README.md).
The signal mark comes from RemakeLive Studio. Inter and the GitHub Octicon are distributed with their licenses in `static/`.

## Pages assembly

The Pages workflow first builds the homepage, then unpacks a pinned snapshot of Studio's old publication into `public/TikTools-app/`.
`node build.mjs` copies the homepage to the root of `public/` and checks the archived app, demo, and signed updater feeds.
Each project still publishes its own Pages site. Never point the Vite output at the compatibility archive.

With the repository variable `STUDIO_LIVE=true`, assembly drops the archived sitemap and replaces legacy HTML entry points with Studio redirects.
The old assets remain available for clients using cached HTML. Both 404 pages are excluded from indexing and link to Studio.
The root robots file points at the Studio sitemap.

Public landing and documentation pages advertise the canonical Studio URL and
provide an immediate HTML redirect when JavaScript is off. App, overlay and demo
links stay on the original host, with queries and fragments handled in the browser.
