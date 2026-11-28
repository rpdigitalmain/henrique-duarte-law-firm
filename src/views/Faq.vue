<script setup>
import { useContent } from '../content'
import PageHero from '../components/shared/PageHero.vue'
import FaqList from '../components/shared/FaqList.vue'

const { faqPage, faq, faqLabel } = useContent()

defineOptions({ name: 'FaqPage' })
</script>

<template>
  <PageHero v-bind="faqPage.hero" />
  <section class="wrap pad faq-layout" :aria-label="faqLabel">
    <FaqList :items="faq.slice(0, 6)" open-first />
    <FaqList :items="faq.slice(6)" />
  </section>
</template>
