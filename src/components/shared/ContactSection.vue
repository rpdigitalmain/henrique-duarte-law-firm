<script setup>
import ContactForm from './ContactForm.vue'
import { site } from '../../data/site'
</script>

<template>
  <section id="contact" class="contact wrap">
    <span class="label">Contact</span>
    <h2 v-reveal>Let’s set up your first consultation.</h2>
    <div class="contact-grid">
      <div v-reveal class="map">
        <span class="map-open">In-person consultations</span>
        <div class="address">
          <div><b>Location</b>{{ site.location }} · By appointment</div>
          <div><b>Contact</b>{{ site.attendance }}</div>
        </div>
      </div>
      <ContactForm v-reveal />
    </div>
  </section>
</template>
