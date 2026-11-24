<script setup>
import { RouterLink, useRoute } from 'vue-router'

defineProps({
  label: { type: String, required: true },
  title: { type: String, required: true },
  intro: { type: String, required: true },
})

const route = useRoute()
</script>

<template>
  <section class="page-hero">
    <div v-reveal class="wrap">
      <nav aria-label="Breadcrumb">
        <RouterLink to="/">Home</RouterLink> &gt; {{ route.meta.title }}
      </nav>
      <b>{{ label }}</b>
      <h1>{{ title }}</h1>
      <p>{{ intro }}</p>
    </div>
  </section>
</template>
