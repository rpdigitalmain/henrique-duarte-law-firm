<script setup>
import { images } from '../../data/site/images'
import SiteImage from '../ui/SiteImage.vue'
import ContactForm from './ContactForm.vue'
import SectionLabel from '../ui/SectionLabel.vue'
import { contact } from '../../data/shared/contact'
import { site } from '../../data/site/site'
</script>

<template>
  <section id="contact" class="contact wrap">
    <SectionLabel>{{ contact.label }}</SectionLabel>
    <h2 v-reveal>{{ contact.title }}</h2>
    <div class="contact-grid">
      <div v-reveal class="map">
        <SiteImage :file="images.contact" class="map-image" />
        <span class="map-open">{{ contact.visitLabel }}</span>
        <div class="address">
          <div><b>{{ contact.locationLabel }}</b>{{ site.location }} · {{ contact.appointment }}</div>
          <div><b>{{ contact.label }}</b>{{ site.attendance }}</div>
        </div>
      </div>
      <ContactForm v-reveal />
    </div>
  </section>
</template>
