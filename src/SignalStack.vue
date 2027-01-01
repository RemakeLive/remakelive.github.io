<script setup>
import { CodeXml, Mic, MessageSquareHeart, Video } from '@lucide/vue'

const nodes = [
  { x: 93, y: 112, icon: Mic, ink: '#ef3155' },
  { x: 524, y: 116, icon: CodeXml, ink: '#283246' },
  { x: 76, y: 310, icon: Video, ink: '#069e9b' },
  { x: 542, y: 315, icon: MessageSquareHeart, ink: '#f13458' },
]
</script>

<template>
  <svg class="stack" viewBox="0 0 620 460" fill="none" aria-hidden="true">
    <defs>
      <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="10" cy="10" r="1.15" fill="currentColor"/>
      </pattern>
      <radialGradient id="fade">
        <stop offset="50%" stop-color="white"/><stop offset="100%" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <mask id="edge"><ellipse cx="310" cy="230" rx="355" ry="260" fill="url(#fade)"/></mask>
      <linearGradient id="coral" x2=".8" y2="1">
        <stop stop-color="#ff7781"/><stop offset=".52" stop-color="#ff3c59"/><stop offset="1" stop-color="#f51c48"/>
      </linearGradient>
      <linearGradient id="rim">
        <stop stop-color="#d91a40"/><stop offset=".05" stop-color="#ff3656"/><stop offset=".47" stop-color="#f42247"/>
        <stop offset=".54" stop-color="#d2113a"/><stop offset="1" stop-color="#b90734"/>
      </linearGradient>
      <linearGradient id="graphite" x2="0.3" y2="1">
        <stop stop-color="#717886"/><stop offset="1" stop-color="#272c38"/>
      </linearGradient>
      <linearGradient id="black">
        <stop stop-color="#121723"/><stop offset=".07" stop-color="#343949"/><stop offset=".46" stop-color="#292d39"/>
        <stop offset=".54" stop-color="#10141e"/><stop offset="1" stop-color="#242636"/>
      </linearGradient>
      <linearGradient id="aqua" x2="0.3" y2="1">
        <stop stop-color="#00c5c1"/><stop offset="1" stop-color="#70fff2"/>
      </linearGradient>
      <linearGradient id="sea">
        <stop stop-color="#009998"/><stop offset=".07" stop-color="#12e6da"/><stop offset=".46" stop-color="#02cabe"/>
        <stop offset=".54" stop-color="#009693"/><stop offset="1" stop-color="#04beb8"/>
      </linearGradient>
      <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="14"/>
      </filter>
      <path id="plane" d="M-146 -15 -26 -80 Q0 -94 26 -80 L146 -15 Q174 0 146 15 L26 80 Q0 94 -26 80 L-146 15 Q-174 0 -146 -15Z"/>
      <path id="side" d="M-160 0V22 Q-160 30 -146 37 L-26 102 Q0 116 26 102 L146 37 Q160 30 160 22 V0Z"/>
      <g id="signal" stroke-width="16" stroke-linecap="round">
        <path d="M-56 -8v20 M-28 -36v72 M0 -19v38 M28 -44v80 M56 -8v18"/>
      </g>
    </defs>
    <g mask="url(#edge)">
      <path fill="url(#dots)" opacity=".36" d="M0 0h620v460H0z"/>
      <g stroke="currentColor" stroke-width="1.3">
        <path d="M-20 180 440 -65M180 520 680 250M460 500 -60 220M205 -60 660 186" opacity=".45"/>
        <path d="M93 112v54q0 10 10 15l126 68M524 116v40q0 12-12 18l-119 65M76 310l60-33q9-5 20 0l77 42M542 315l-64-35q-10-5-20 0l-70 38" stroke-dasharray="5 5"/>
        <path d="M134 400 310 305 479 396 M112 64 310 172 506 65" stroke-dasharray="4 6"/>
      </g>
    </g>
    <g v-for="(point,i) in [[155,73],[464,61],[34,240],[567,214],[165,380],[480,396]]"
       :key="i" :transform="'translate('+point.join(' ')+')'">
      <circle r="4.5" :fill="i % 2 ? '#ff4360' : '#10c3c0'"/>
      <circle r="2" fill="white"/>
    </g>
    <g transform="translate(310 319)">
      <use href="#plane" transform="translate(0 28)" fill="#073740" opacity=".24" filter="url(#blur)"/>
      <use href="#side" fill="url(#sea)"/>
      <use href="#plane" fill="url(#aqua)" stroke="#adfff4" stroke-width="2"/>
      <use href="#plane" transform="scale(.84)" stroke="white" opacity=".56"/>
      <use href="#plane" transform="translate(0 -22) scale(.94)" fill="#005c65" opacity=".64" filter="url(#blur)"/>
    </g>
    <g stroke="currentColor" stroke-dasharray="4 5" stroke-width="1.6">
      <path d="M170 148v167m280-167v167M310 200v185"/>
    </g>
    <g transform="translate(310 229)">
      <use href="#side" fill="url(#black)"/>
      <use href="#plane" fill="url(#graphite)" stroke="#646b79" stroke-width="1.6"/>
      <use href="#plane" transform="scale(.86)" stroke="#959dab"/>
      <use href="#plane" transform="translate(0 -32) scale(.96)" fill="#0e0f1b" opacity=".72" filter="url(#blur)"/>
      <g transform="translate(-127 38) skewY(28)">
        <rect width="28" height="5" rx="2.5" fill="#48f5e1"/>
        <circle cx="38" cy="2.5" r="2.5" fill="white"/>
        <circle cx="48" cy="2.5" r="2.5" fill="#ff4966"/>
      </g>
      <path v-for="n in 10" :key="n" :transform="'translate('+(66+6*n)+' '+(65-3.25*n)+')'" d="M0 0v9" stroke="#070911" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <g class="lid">
      <use href="#side" fill="url(#rim)"/>
      <use href="#plane" fill="url(#coral)" stroke="#ff8593" stroke-width="1.8"/>
      <use href="#signal" transform="matrix(.88 -.48 .88 .48 0 5)" stroke="#c5163e"/>
      <use href="#signal" transform="matrix(.88 -.48 .88 .48 0 0)" stroke="#fff"/>
    </g>
    <g v-for="node in nodes" :key="node.x" :transform="'translate('+node.x+' '+node.y+')'">
      <rect x="-29" y="-22" width="58" height="58" rx="17" fill="#272f48" opacity=".18" filter="url(#blur)"/>
      <rect x="-29" y="-26" width="58" height="58" rx="16" class="node-edge"/>
      <rect x="-29" y="-29" width="58" height="58" rx="16" class="node"/>
      <component :is="node.icon" :color="node.ink" x="-14" y="-14" :size="28" :stroke-width="2.1"/>
    </g>
  </svg>
</template>

<style scoped>
.stack { width:100%; color:var(--trace); overflow:visible }
.node { fill:#fff; stroke:#e1e3e8 }
.node-edge { fill:#dfe3ea }
.lid { transform:translate(310px,137px) }
@media (prefers-reduced-motion:no-preference) {
  .lid { animation: hover 5s ease-in-out infinite alternate }
  @keyframes hover { to { transform:translate(310px,122px) } }
}
</style>
