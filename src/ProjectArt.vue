<script setup>
defineProps({ project: Object })
</script>
<template>
  <div class="art" :class="project.color" aria-hidden="true">
    <svg v-if="project.repo === 'remakelive-studio'" viewBox="0 0 380 162" fill="none">
      <g stroke="currentColor" stroke-width="3.6" stroke-linecap="round" opacity=".44">
        <path v-for="(h,i) in [4,10,17,9,5,13,27,16,8,20,35,21,11,17,10,4,14,20,6,10,14,22,9,3,8,13,7,11,18,33,20,10,23,12,6,10,18,11,4]"
          :key="i" :d="'M'+(i*10)+' '+(82-h)+'v'+(2*h)"/>
      </g>
      <g transform="rotate(-10 190 80)">
        <rect x="132" y="41" width="116" height="86" rx="25" fill="#c10c35"/>
        <rect x="132" y="33" width="116" height="86" rx="25" class="tile"/>
        <path d="M179 60Q179 55 184 58L211 74Q215 77 211 80L184 96Q179 99 179 93Z" fill="#bb0e36"/>
        <path d="M179 57Q179 52 184 55L211 71Q215 74 211 77L184 93Q179 96 179 90Z" fill="white"/>
      </g>
    </svg>
    <svg v-else-if="project.repo === 'Next-Desk'" viewBox="0 0 380 162" fill="none">
      <g transform="translate(190 78) rotate(12) skewX(-8) scale(1 .84)">
        <rect x="-67" y="-55" width="134" height="136" rx="23" fill="#111821"/>
        <rect x="-67" y="-68" width="134" height="136" rx="23" fill="#303747" stroke="#515866" stroke-width="3"/>
        <g v-for="(color,i) in ['#52f1db','#fc526d','#fefefe','#fff','#586273','#51f5e2','#586273','#58ebdd','#fff']" :key="i"
           :transform="'translate('+((i%3-1)*39)+' '+((Math.floor(i/3)-1)*40)+')'">
          <rect x="-17" y="-16" width="34" height="36" rx="8" fill="#151926"/>
          <rect x="-16" y="-18" width="32" height="32" rx="8" :fill="color"/>
          <path v-if="i===0" d="M-4-9 7-2-4 5Z" fill="#242b36"/>
          <circle v-if="i===1" r="6" cy="-2" fill="white"/>
          <path v-if="i===2" d="M-4-8V4M4-8V4" stroke="#33394c" stroke-width="4"/>
          <path v-if="i===4" d="M0-9V5M-7-2H7" stroke="white" stroke-linecap="round" stroke-width="3"/>
        </g>
      </g>
    </svg>
    <svg v-else-if="project.repo === 'effect-bridge'" viewBox="0 0 380 162" fill="none">
      <g transform="rotate(-14 176 86)">
        <rect x="125" y="38" width="100" height="96" rx="24" fill="#6033bd"/>
        <rect x="125" y="32" width="100" height="96" rx="24" class="tile"/>
      </g>
      <g transform="rotate(13 210 83)">
        <rect x="165" y="39" width="94" height="94" rx="22" fill="#b194ff" fill-opacity=".76" stroke="#fff" stroke-width="2"/>
        <path d="M209 54Q214 81 241 86Q214 91 209 118Q204 91 177 86Q204 81 209 54Z" fill="#fff"/>
      </g>
      <path d="M267 16Q269 32 284 34Q269 36 267 52Q265 36 250 34Q265 32 267 16M110 91Q111 100 120 101Q111 102 110 111Q109 102 100 101Q109 100 110 91" fill="currentColor"/>
    </svg>
    <div v-else class="badge">
      <component :is="project.icon" :size="53" :stroke-width="1.85"/>
    </div>
  </div>
</template>

<style scoped>
.red { color:#f32550 }
.teal { color:#06b7aa }
.purple { color:#8a59ee }
.blue { color:#3782e9 }
.orange { color:#f3792e }
.art {
  flex:none;
  height:clamp(146px,12vw,170px);
  display:grid;
  place-items:center;
  position:relative;
  isolation:isolate;
  overflow:hidden;
  background:linear-gradient(115deg,color-mix(in srgb,currentColor 7%,var(--bg)),color-mix(in srgb,currentColor 21%,var(--bg)));
}
.art::before, .art::after { content:''; position:absolute; z-index:-1 }
.art::before {
  inset:0;
  background:radial-gradient(currentColor .85px, transparent 1px) center / 16px 16px;
  opacity:.25;
}
.art::after { width:185px; height:185px; border-radius:50%; border:1px solid; box-shadow:0 0 0 34px transparent,0 0 0 35px color-mix(in srgb,currentColor 48%,transparent); opacity:.13 }
.art>svg { width:100%; height:100%; position:absolute; filter:drop-shadow(0 12px 9px color-mix(in srgb,currentColor 21%,transparent)) }
.tile { fill:currentColor; stroke:#ffffff77; stroke-width:2 }
.badge { transform:rotate(-9deg); padding:19px; background:linear-gradient(140deg,color-mix(in srgb,currentColor 75%,white),currentColor); border-radius:25px; border:2px solid #ffffff50; box-shadow:0 7px 0 color-mix(in srgb,currentColor 74%,black), 0 16px 17px color-mix(in srgb,currentColor 26%,transparent) }
.badge svg { display:block; color:white }
</style>
