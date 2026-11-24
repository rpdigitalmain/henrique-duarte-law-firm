<script setup>
import PageHero from '../components/shared/PageHero.vue'
import { gallery } from '../data/pages/gallery'
import ImagePlaceholder from '../components/ui/ImagePlaceholder.vue'
import SectionLabel from '../components/ui/SectionLabel.vue'

defineOptions({ name: 'GalleryPage' })
</script>

<template>
  <PageHero v-bind="gallery.hero" />
  <section class="pad" aria-labelledby="office-tour">
    <div class="office-gallery">
      <div v-reveal class="gallery-cover">
        <ImagePlaceholder />
        <h2 id="office-tour">{{ gallery.tourTitle }}</h2>
      </div>
      <ImagePlaceholder v-reveal />
      <ImagePlaceholder v-reveal />
      <ImagePlaceholder v-reveal class="gallery-wide" />
    </div>
  </section>
  <section class="paper pad">
    <div class="space-info">
      <div v-reveal>
        <SectionLabel>{{ gallery.space.label }}</SectionLabel>
        <h2>{{ gallery.space.title }}</h2>
      </div>
      <div v-reveal>
        <p v-for="paragraph in gallery.space.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
  </section>
</template>
