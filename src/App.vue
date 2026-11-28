<script setup>
import { watchEffect } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { contentState } from './content'
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'
import WhatsApp from './components/layout/WhatsApp.vue'

const route = useRoute()

watchEffect(() => {
  const { seo, siteTitle, homeLink, links } = contentState.content
  const routeName = route.name ?? 'home'
  const metadata = seo[routeName]
  const canonicalPath = route.matched.at(-1)?.aliasOf?.path ?? route.path
  const label = routeName === 'home' ? homeLink.label : links.find(({ to }) => to === canonicalPath)?.label
  document.title = metadata?.title || `${label || route.meta.title || homeLink.label} | ${siteTitle}`
  document.querySelector('meta[name="description"]')?.setAttribute('content', metadata?.description ?? '')
})
</script>

<template>
  <Header />
  <main :class="{ inner: route.name !== 'home' }">
    <span class="cms-status" role="status">{{ contentState.status === 'loading' ? 'Updating site content…' : '' }}</span>
    <RouterView />
  </main>
  <Footer />
  <WhatsApp />
</template>

<style scoped>
.cms-status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
</style>
