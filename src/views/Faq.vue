<script setup>
import PageHero from '../components/shared/PageHero.vue'
import FaqList from '../components/shared/FaqList.vue'
import { faq } from '../data/faq'

defineOptions({ name: 'FaqPage' })
</script>

<template>
  <PageHero label="Before your consultation" title="Questions before your first consultation" intro="I’ve gathered common questions about how consultations work, which documents to bring, and how to prepare." />
  <section class="wrap pad faq-layout" aria-label="Frequently asked questions">
    <FaqList :items="faq.slice(0, 6)" open-first />
    <FaqList :items="faq.slice(6)" />
  </section>
</template>
