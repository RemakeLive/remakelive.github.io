// Curated from github.com/RemakeLive/.github/blob/main/profile/README.md.
import { AudioLines, BookOpen, Boxes, Layers, PanelsTopLeft, Route, Terminal, Wind } from '@lucide/vue'

export const studio = 'https://remakelive.stream/studio/'
export const github = 'https://github.com/RemakeLive'
const pages = 'https://remakelive.github.io/'

export const creators = [
  {
    name: 'RemakeLive Studio', repo: 'remakelive-studio', color: 'red',
    description: 'Turn chat commands, gifts and viewer points into live alerts and OBS actions.',
    link: studio, action: 'Explore Studio',
  },
  {
    name: 'Next Desk', repo: 'Next-Desk', color: 'teal',
    description: 'Control OBS, apps and audio from your browser or a paired phone.',
    link: pages + 'Next-Desk/demo.html', action: 'Try demo',
  },
  {
    name: 'Effect Bridge', repo: 'effect-bridge', color: 'purple',
    description: 'Add face tracking, live video effects and animated gifts to your OBS scenes.',
    link: pages + 'effect-bridge/', action: 'Open editor',
  },
  {
    name: 'nnnoiseless', repo: 'nnnoiseless', icon: AudioLines, color: 'blue',
    description: 'Remove background noise from speech with Rust-powered browser and desktop apps.',
    link: github + '/nnnoiseless-apps', action: 'View apps',
  },
]

export const developers = [
  {
    name: 'Stage Engine', repo: 'stage-engine', icon: Layers, color: 'orange',
    description: 'Build animated Vue scenes and overlays in the browser and export standalone HTML.',
    link: pages + 'stage-engine/', action: 'Open editor',
  },
  {
    name: 'Remake UI', repo: 'remake-ui', icon: PanelsTopLeft, color: 'purple',
    description: 'Design accessible Vue interfaces with themeable components and a visual builder.',
    link: pages + 'remake-ui/', action: 'View components',
  },
  {
    name: 'WindRust', repo: 'windrust', icon: Wind, color: 'teal',
    description: 'Compile utility classes into CSS with Rust. Try it in the interactive playground.',
    link: pages + 'windrust/PLAYGROUND.html', action: 'Open playground',
  },
  {
    name: 'VizePress', repo: 'vizepress', icon: BookOpen, color: 'blue',
    description: 'Publish searchable documentation with Markdown and Vue, compiled with Vize.',
    link: pages + 'vizepress/', action: 'Read docs',
  },
  {
    name: 'Tour Engine', repo: 'tour-engine', icon: Route, color: 'red',
    description: 'Guide users through your app with interactive tours and scripted demos.',
  },
  {
    name: 'Host Runtime', repo: 'host-runtime', icon: Terminal, color: 'purple',
    description: 'Connect native webviews and TypeScript clients to Rust commands.',
  },
  {
    name: 'Prebind', repo: 'prebind', icon: Boxes, color: 'orange',
    description: 'Build a Rust provider once and generate lightweight clients for multiple apps.',
  },
]
