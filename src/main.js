import '@babel/polyfill'
import 'mutationobserver-shim'
import { createApp } from 'vue'
import App from './App.vue'
import '@/assets/styles/main.css'

document.title = 'Ayok Dwi Nugroho — Fullstack Developer'

createApp(App).mount('#app')
