<script setup>
import { ref } from 'vue'

defineOptions({ name: 'UiButton' })

defineProps({
  type: { type: String, default: 'button' },
})

const button = ref(null)

defineExpose({
  focus: () => button.value?.focus(),
})
</script>

<template>
  <button ref="button" :type="type">
    <slot />
  </button>
</template>
