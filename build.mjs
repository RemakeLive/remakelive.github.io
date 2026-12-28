import { unlinkSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'

const project = 'public/TikTools-app'
const live = process.env.STUDIO_LIVE === 'true'
const base = live ? '/studio/' : '/TikTools-app/'
const files = readdirSync(project, {recursive:true})
assert.ok(files.includes('app/index.html') && files.includes('demo/index.html'))
for (const channel of ['beta', 'stable']) {
  for (const ext of ['json', 'json.sig']) {
    assert.ok(readFileSync(project + '/updates/' + channel + '.' + ext).length)
  }
}
writeFileSync('public/robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://remakelive.stream' + base + 'sitemap.xml\n')
writeFileSync('public/index.html', '<!doctype html><html lang="en"><meta charset="utf-8"><title>RemakeLive</title><h1>RemakeLive</h1><a href="https://remakelive.stream' + base + '">RemakeLive Studio</a></html>')
if (live) {
  // The archived sitemap only advertises retired addresses.
  unlinkSync(project + '/sitemap.xml')
  const missing = '<!doctype html><html lang="en"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex,follow"><title>Page not found | RemakeLive Studio</title>' +
    '<h1>Page not found</h1><a href="https://remakelive.stream' + base + '">Open RemakeLive Studio</a></html>'
  writeFileSync(project + '/404.html', missing)
  writeFileSync('public/404.html', missing)
  // Keep interactive pages on the same origin so signed-in tabs keep their browser storage.
  for (const path of files.filter(file => file.endsWith('.html') && file !== '404.html')) {
    const suffix = path.split('/').map(encodeURIComponent).join('/').replace(/(^|\/)index\.html$/, '$1')
    const interactive = /^(app|demo)\//.test(path)
    const destination = interactive ? '/remakelive-studio/' + suffix : 'https://remakelive.stream' + base + suffix
    const canonical = 'https://remakelive.stream' + (/^landing\/(en\/)?index\.html$/.test(path) ? base : base + suffix)
    // Redirect even when the crawler skips scripts. Session and overlay URLs stay on this origin.
    const discovery = interactive
      ? '<meta name="robots" content="noindex,follow">'
      : `<link rel="canonical" href="${canonical}"><noscript><meta http-equiv="refresh" content="0;url=${canonical}"></noscript>`
    writeFileSync(project + '/' + path, `<!doctype html><html lang="en"><meta charset="utf-8">
${discovery}<meta name="referrer" content="no-referrer">
<title>RemakeLive Studio</title>
<script>location.replace(${JSON.stringify(destination)} + location.search + location.hash)</script>
<a href="${destination}">Open RemakeLive Studio</a></html>`)
  }
  for (const page of ['app/index.html', 'app/overlay.html', 'demo/index.html']) {
    const redirect = readFileSync(project + '/' + page, 'utf8')
    assert.match(redirect, /noindex,follow/)
    assert.doesNotMatch(redirect, /https:|refresh/)
    assert.ok(redirect.includes('location.search + location.hash'))
  }
  for (const page of ['index.html', 'landing/en/index.html', 'es/user/live/feed.html']) {
    const redirect = readFileSync(project + '/' + page, 'utf8')
    const target = 'https://remakelive.stream' + base + (page.endsWith('index.html') ? '' : page)
    assert.ok(redirect.includes(`rel="canonical" href="${target}"`))
    assert.ok(redirect.includes(`http-equiv="refresh" content="0;url=${target}"`))
    assert.doesNotMatch(redirect, /noindex/)
  }
}
