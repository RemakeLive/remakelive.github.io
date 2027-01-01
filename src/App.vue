<script setup>
import { onMounted, ref } from 'vue'
import { ArrowDown, ArrowUpRight, CodeXml, LayoutGrid, Moon, Play, Sun, Video } from '@lucide/vue'
import { creators, developers, github, studio } from './projects.js'
import SignalStack from './SignalStack.vue'
import ProjectArt from './ProjectArt.vue'

const filters = [
  { name: 'All', icon: LayoutGrid, projects: [...creators, ...developers] },
  { name: 'For creators', icon: Video, projects: creators },
  { name: 'For developers', icon: CodeXml, projects: developers },
]
const selected = ref(0)
const dark = ref(false)
onMounted(() => { dark.value = document.documentElement.dataset.theme === 'dark' })
function toggleTheme() {
  dark.value = !dark.value
  const theme = dark.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  try { localStorage.setItem('remakelive.home.theme', theme) } catch { /* Private browsing */ }
}
</script>

<template>
  <header id="top">
    <div class="wrap flex items-center justify-between">
      <a class="brand inline-flex items-center" href="#top"><img src="/signal.svg" alt="" width="35" height="35">RemakeLive</a>
      <nav class="flex items-center" aria-label="Main">
        <a class="projects-link" href="#projects">Projects</a>
        <a class="inline-flex items-center gap-1" :href="studio + 'en/'">Studio docs <ArrowUpRight :size="16"/></a>
        <a class="github inline-flex items-center gap-2" :href="github" aria-label="RemakeLive on GitHub">
          <img src="/github.svg" width="20" height="20" alt=""><span>GitHub</span>
        </a>
        <button class="interactive theme" type="button" @click="toggleTheme" :aria-label="dark ? 'Use light theme' : 'Use dark theme'">
          <Sun v-if="dark" :size="20"/><Moon v-else :size="20"/>
        </button>
      </nav>
    </div>
  </header>
  <main>
    <section class="hero wrap grid items-center" aria-labelledby="intro">
      <div class="intro">
        <h1 id="intro">Open-source tools<br>for <em>live creators.</em></h1>
        <p>Local-first apps for live production, plus Vue libraries and Rust tools for developers.</p>
        <div class="actions flex items-center gap-3">
          <a class="primary inline-flex items-center" href="#projects">Explore projects <ArrowDown :size="18"/></a>
          <a class="secondary inline-flex items-center" :href="studio + 'demo/'"><Play :size="16" fill="currentColor"/>Try Studio demo</a>
        </div>
      </div>
      <SignalStack/>
    </section>
    <section id="projects" aria-labelledby="directory">
      <div class="wrap">
        <div class="toolbar flex items-center justify-between">
          <h2 id="directory">Projects</h2>
          <div class="interactive filters flex" role="group" aria-label="Filter projects">
            <button v-for="(filter,i) in filters" :key="filter.name" class="inline-flex items-center gap-2"
              type="button" :aria-pressed="selected === i" @click="selected = i">
              <component :is="filter.icon" :size="17"/>{{ filter.name }}
            </button>
          </div>
        </div>
        <div class="cards grid" aria-live="polite">
          <article v-for="project in filters[selected].projects" :key="project.repo" class="card relative flex flex-col overflow-hidden">
            <ProjectArt :project="project"/>
            <div class="details flex flex-col">
              <h3>{{ project.name }}</h3>
              <p>{{ project.description }}</p>
              <div class="flex items-center justify-between">
                <a class="visit inline-flex items-center gap-1" :href="project.link || github + '/' + project.repo"
                   :aria-label="(project.action || 'View source') + ' — ' + project.name">
                  {{ project.action || 'View source' }} <ArrowUpRight :size="17"/>
                </a>
                <a v-if="project.link" class="source relative" :href="github + '/' + project.repo" :aria-label="project.name + ' on GitHub'">
                  <img src="/github.svg" width="20" height="20" alt="">
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
  <footer>
    <div class="wrap flex items-center justify-between">
      <a class="brand inline-flex items-center" href="#top"><img src="/signal.svg" width="28" height="28" alt="">RemakeLive</a>
      <a class="inline-flex items-center gap-1" href="https://github.com/orgs/RemakeLive/repositories">All repositories <ArrowUpRight :size="16"/></a>
    </div>
  </footer>
</template>
