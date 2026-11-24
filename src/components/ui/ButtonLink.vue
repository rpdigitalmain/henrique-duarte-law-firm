<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  to: { type: [String, Object], required: true },
})
</script>

<template>
  <RouterLink :to="to">
    <slot />
  </RouterLink>
</template>
