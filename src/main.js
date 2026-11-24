import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'
import '@fontsource-variable/inter/wght.css'
import './assets/styles/main.scss'

createApp(App).use(router).directive('reveal', reveal).mount('#app')
