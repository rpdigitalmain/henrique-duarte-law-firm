<script setup>
const value = defineModel({ type: String })
</script>

<template>
  <select v-model="value">
    <slot />
  </select>
</template>
