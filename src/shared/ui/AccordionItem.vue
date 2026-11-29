<script setup>
import Icon from './Icon.vue'
defineProps({
  summary: { type: String, required: true },
})
</script>

<template>
  <details>
    <summary>{{ summary }}<span class="faq-toggle"><Icon name="expand" /></span></summary>
    <slot />
  </details>
</template>
