<script setup>
import PageHero from '../../shared/ui/PageHero.vue'
import FaqList from './FaqList.vue'
import { faq, faqLabel, faqPage } from './content'

defineOptions({ name: 'FaqPage' })
</script>

<template>
  <PageHero v-bind="faqPage.hero" />
  <section class="wrap pad faq-layout" :aria-label="faqLabel">
    <FaqList :items="faq.slice(0, 6)" open-first />
    <FaqList :items="faq.slice(6)" />
  </section>
</template>
