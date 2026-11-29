import { createApp } from 'vue'
import App from './app/App.vue'
import router from './app/router/index'
import reveal from './shared/directives/reveal'
import './shared/styles/main.scss'

createApp(App).use(router).directive('reveal', reveal).mount('#app')
