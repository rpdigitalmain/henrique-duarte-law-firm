<script setup>
import AccordionItem from '../../shared/ui/AccordionItem.vue'

defineProps({
  items: { type: Array, required: true },
  openFirst: Boolean,
})
</script>

<template>
  <div class="accordions">
    <AccordionItem v-for="({ question, answer }, index) in items" :key="question" v-reveal name="faq" :open="openFirst && index === 0" :summary="question">
      <p>{{ answer }}</p>
    </AccordionItem>
  </div>
</template>
