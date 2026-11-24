<script setup>
import PageHero from '../components/shared/PageHero.vue'

defineOptions({ name: 'GalleryPage' })
</script>

<template>
  <PageHero label="My office" title="A place to talk things through" intro="Take a look around the office and see how I set up each space for visitors." />
  <section class="pad" aria-labelledby="office-tour">
    <div class="office-gallery">
      <div v-reveal class="gallery-cover">
        <img src="../assets/images/placeholder.svg" alt="">
        <h2 id="office-tour">Inside the office</h2>
      </div>
      <img v-reveal src="../assets/images/placeholder.svg" alt="">
      <img v-reveal src="../assets/images/placeholder.svg" alt="">
      <img v-reveal class="gallery-wide" src="../assets/images/placeholder.svg" alt="">
    </div>
  </section>
  <section class="paper pad">
    <div class="space-info">
      <div v-reveal>
        <span class="label">The space</span>
        <h2>It all starts at the meeting table.</h2>
      </div>
      <div v-reveal>
        <p>I chose a table wide enough to lay out a contract and take notes side by side.</p>
        <p>One shelf holds the notebooks, folders, and paper I use to draw timelines.</p>
        <p>For video consultations, I use a private room and share the document on screen so we can read it together.</p>
      </div>
    </div>
  </section>
</template>
