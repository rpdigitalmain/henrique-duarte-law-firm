<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

defineOptions({ name: 'HomeHero' })

const slides = [
  {
    label: "My background",
    title: "I’m Helena Valença. Let’s start with your story.",
    description: "I help families and independent professionals work through decisions, documents, and agreements.",
    action: "Learn about my practice",
    to: "/about",
  },
  {
    label: "Practice areas",
    title: "What should you agree on before signing?",
    description: "Deadlines, payments, and responsibilities are easier to discuss when they’re in writing.",
    action: "Explore my services",
    to: "/services",
  },
  {
    label: "Helena Valença · Law Practice",
    title: "Let’s talk before you decide.",
    description: "I help you understand what’s at stake when your family circumstances change or you’re about to sign an important document.",
    action: "Get in touch",
    to: "/#contact",
  },
]

const active = ref(slides.length - 1)
const slide = computed(() => slides[active.value])
const count = (number) => String(number).padStart(2, '0')
</script>

<template>
  <section id="intro" class="hero">
    <div class="wrap">
      <div v-reveal class="hero-copy">
        <span class="label">{{ slide.label }}</span>
        <h1>{{ slide.title }}</h1>
        <p>{{ slide.description }}</p>
        <RouterLink class="hero-link" :to="slide.to">{{ slide.action }}</RouterLink>
      </div>
      <div class="slider" aria-label="Featured slides">
        <span>{{ count(active + 1) }} / {{ count(slides.length) }}</span>
        <button v-for="(_, index) in slides" :key="index" type="button" :aria-label="'Show slide ' + (index + 1)" :aria-pressed="index === active" @click="active = index">
        </button>
      </div>
    </div>
  </section>
</template>
