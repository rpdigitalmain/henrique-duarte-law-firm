<script setup>
import placeholder from '../../assets/images/placeholder.svg'

defineProps({
  alt: { type: String, default: '' },
})
</script>

<template>
  <img :src="placeholder" :alt="alt">
</template>
