import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { siteTitle } from './src/data/site/site.js'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig(({ mode }) => ({
  server: {
    proxy: {
      '/cms-api/': loadEnv(mode, root, 'CMS_PROXY_URL').CMS_PROXY_URL || 'http://127.0.0.1:8080',
    },
  },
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
}))
