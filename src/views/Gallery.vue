<script setup>
import { images } from '../data/site/images'
import PageHero from '../components/shared/PageHero.vue'
import { gallery } from '../data/pages/gallery'
import SiteImage from '../components/ui/SiteImage.vue'
import SectionLabel from '../components/ui/SectionLabel.vue'

defineOptions({ name: 'GalleryPage' })
</script>

<template>
  <PageHero v-bind="gallery.hero" />
  <section class="pad" aria-labelledby="office-tour">
    <div class="office-gallery">
      <div v-reveal class="gallery-cover">
        <SiteImage :file="images.gallery[0]" />
        <h2 id="office-tour">{{ gallery.tourTitle }}</h2>
      </div>
      <SiteImage :file="images.gallery[1]" v-reveal />
      <SiteImage :file="images.gallery[2]" v-reveal />
      <SiteImage :file="images.gallery[3]" v-reveal class="gallery-wide" />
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
