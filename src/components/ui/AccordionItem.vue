<script setup>
defineProps({
  summary: { type: String, required: true },
})
</script>

<template>
  <details>
    <summary>{{ summary }}</summary>
    <slot />
  </details>
</template>
