<script setup>
import { images } from '../../app/config/images'
import { computed, ref } from 'vue'
import { carousel, slides } from './content'
import SiteImage from '../../shared/ui/SiteImage.vue'
import ButtonLink from '../../shared/ui/ButtonLink.vue'
import SectionLabel from '../../shared/ui/SectionLabel.vue'

defineOptions({ name: 'HomeHero' })

const active = ref(slides.length - 1)
const slide = computed(() => slides[active.value])
const count = (number) => String(number).padStart(2, '0')
</script>

<template>
  <section id="intro" class="hero">
    <SiteImage :file="images.hero" class="hero-image" />
    <div class="wrap">
      <div v-reveal class="hero-copy">
        <SectionLabel>{{ slide.label }}</SectionLabel>
        <h1>{{ slide.title }}</h1>
        <p>{{ slide.description }}</p>
        <ButtonLink class="hero-link" :to="slide.to">{{ slide.action }}</ButtonLink>
      </div>
      <div class="slider" :aria-label="carousel.label">
        <span>{{ count(active + 1) }} / {{ count(slides.length) }}</span>
        <button v-for="(_, index) in slides" :key="index" type="button" :aria-label="carousel.buttonLabel(index + 1)" :aria-pressed="index === active" @click="active = index">
        </button>
      </div>
    </div>
  </section>
</template>
