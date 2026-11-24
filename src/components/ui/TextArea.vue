<script setup>
const value = defineModel({ type: String })
</script>

<template>
  <textarea v-model="value"></textarea>
</template>
