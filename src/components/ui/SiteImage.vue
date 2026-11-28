<script setup>
import { computed, ref } from 'vue'
import placeholder from '../../assets/images/placeholder.svg'

const props = defineProps({
  file: { type: Object, default: null },
  alt: { type: String, default: '' },
})

const failedUrl = ref('')
const url = computed(() => props.file?.url)
const src = computed(() => url.value && failedUrl.value !== url.value ? url.value : placeholder)
</script>

<template>
  <img :src="src" :alt="alt || file?.alt || ''" @error="failedUrl = url">
</template>
