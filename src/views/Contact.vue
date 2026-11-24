<script setup>
import PageHero from '../components/shared/PageHero.vue'
import FaqList from '../components/shared/FaqList.vue'
import { faq } from '../data/faq'
import ContactSection from '../components/shared/ContactSection.vue'

defineOptions({ name: 'ContactPage' })
</script>

<template>
  <PageHero label="Contact" title="What would you like to discuss?" intro="Tell me briefly what you’d like to discuss and whether you prefer to meet in person or by video." />
  <ContactSection />
  <section class="questions" aria-label="Frequently asked questions">
    <div class="wrap">
      <FaqList :items="faq.slice(0, 6)" open-first />
    </div>
  </section>
</template>
