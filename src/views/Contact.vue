<script setup>
import PageHero from '../components/shared/PageHero.vue'
import FaqList from '../components/shared/FaqList.vue'
import { contactPage } from '../data/pages/contact'
import { faq, faqLabel } from '../data/shared/faq'
import ContactSection from '../components/shared/ContactSection.vue'

defineOptions({ name: 'ContactPage' })
</script>

<template>
  <PageHero v-bind="contactPage.hero" />
  <ContactSection />
  <section class="questions" :aria-label="faqLabel">
    <div class="wrap">
      <FaqList :items="faq.slice(0, 6)" open-first />
    </div>
  </section>
</template>
