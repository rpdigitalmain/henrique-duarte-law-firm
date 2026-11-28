import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'
import { refreshContent } from './content'
import './assets/styles/main.scss'

router.afterEach((_to, _from, failure) => {
  if (!failure) void refreshContent()
})
createApp(App).use(router).directive('reveal', reveal).mount('#app')
