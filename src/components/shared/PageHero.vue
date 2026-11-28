<script setup>
import { computed } from 'vue'
import { useContent } from '../../content'
import { RouterLink, useRoute } from 'vue-router'

const { breadcrumbLabel, homeLink, links } = useContent()

defineProps({
  label: { type: String, required: true },
  title: { type: String, required: true },
  intro: { type: String, required: true },
})

const route = useRoute()
const pageLabel = computed(() => {
  const path = route.matched.at(-1)?.aliasOf?.path ?? route.path
  return links.value.find(({ to }) => to === path)?.label ?? route.meta.title
})
</script>

<template>
  <section class="page-hero">
    <div v-reveal class="wrap">
      <nav :aria-label="breadcrumbLabel">
        <RouterLink :to="homeLink.to">{{ homeLink.label }}</RouterLink> &gt; {{ pageLabel }}
      </nav>
      <b>{{ label }}</b>
      <h1>{{ title }}</h1>
      <p>{{ intro }}</p>
    </div>
  </section>
</template>
