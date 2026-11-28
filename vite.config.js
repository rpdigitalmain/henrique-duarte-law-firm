import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { siteTitle } from './src/data/site/site.js'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    {
      name: 'site-title',
      transformIndexHtml() {
        return [{ tag: 'title', children: siteTitle, injectTo: 'head' }]
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
