<script setup>
defineProps({
  items: { type: Array, required: true },
  openFirst: Boolean,
})
</script>

<template>
  <div class="accordions">
    <details v-for="({ question, answer }, index) in items" :key="question" v-reveal name="faq" :open="openFirst && index === 0">
      <summary>{{ question }}</summary>
      <p>{{ answer }}</p>
    </details>
  </div>
</template>
