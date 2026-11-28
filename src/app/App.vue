<script setup>
import { RouterView, useRoute } from 'vue-router'
import Header from './layout/Header.vue'
import Footer from './layout/Footer.vue'
import WhatsApp from './layout/WhatsApp.vue'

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
