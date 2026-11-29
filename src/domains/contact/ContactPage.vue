<script setup>
import PageHero from '../../shared/ui/PageHero.vue'
import FaqList from '../faq/FaqList.vue'
import { contactPage } from './content'
import { faq, faqLabel } from '../faq/content'
import ContactSection from './ContactSection.vue'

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
