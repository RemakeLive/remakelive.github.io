import { createSSRApp, createApp } from 'vue'
import App from './App.vue'
import './style.css'
import 'virtual:windrust.css'

const mount = import.meta.env.DEV ? createApp : createSSRApp
mount(App).mount('#app')
