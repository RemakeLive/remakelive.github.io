import { readFile, writeFile } from 'node:fs/promises'
import { strict as assert } from 'node:assert'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { creators, developers, github } from './projects.js'

const file = 'dist/index.html'
const template = await readFile(file, 'utf8')
const content = await renderToString(createSSRApp(App))
assert.ok(template.includes('<!--homepage-->'), 'Missing homepage mount point')

// Keep every destination available to crawlers and visitors without JavaScript.
for (const project of [...creators, ...developers]) {
  assert.ok(content.includes(project.name), project.name)
  assert.ok(content.includes('href="' + github + '/' + project.repo + '"'), project.repo)
  if (project.link) assert.ok(content.includes('href="' + project.link + '"'), project.link)
}
await writeFile(file, template.replace('<!--homepage-->', () => content))
