<script setup>
import { RouterView, useRoute } from 'vue-router'
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'
import WhatsApp from './components/layout/WhatsApp.vue'

const route = useRoute()
</script>

<template>
  <Header />
  <main :class="{ inner: route.name !== 'home' }">
    <RouterView />
  </main>
  <Footer />
  <WhatsApp />
</template>
