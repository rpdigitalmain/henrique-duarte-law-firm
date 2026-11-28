<script setup>
import PageHero from '../components/shared/PageHero.vue'
import FaqList from '../components/shared/FaqList.vue'
import { faqPage } from '../data/pages/faq'
import { faq, faqLabel } from '../data/shared/faq'

defineOptions({ name: 'FaqPage' })
</script>

<template>
  <PageHero v-bind="faqPage.hero" />
  <section class="wrap pad faq-layout" :aria-label="faqLabel">
    <FaqList :items="faq.slice(0, 6)" open-first />
    <FaqList :items="faq.slice(6)" />
  </section>
</template>
