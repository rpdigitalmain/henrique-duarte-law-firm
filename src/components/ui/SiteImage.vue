<script setup>
import { computed, ref } from 'vue'
import placeholder from '../../assets/images/placeholder.svg'
import { imageBaseUrl } from '../../data/site/images'

const props = defineProps({
  file: { type: String, default: '' },
  alt: { type: String, default: '' },
})

const failedFile = ref('')
const src = computed(() => props.file && failedFile.value !== props.file
  ? imageBaseUrl + '/' + props.file
  : placeholder)
</script>

<template>
  <img :src="src" :alt="alt" @error="failedFile = file">
</template>
