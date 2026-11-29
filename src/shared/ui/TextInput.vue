<script setup>
const value = defineModel({ type: String })
</script>

<template>
  <input v-model="value">
</template>
