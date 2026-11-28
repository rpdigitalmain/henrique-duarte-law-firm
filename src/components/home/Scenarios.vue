<script setup>
import { useContent } from '../../content'
import SectionLabel from '../ui/SectionLabel.vue'

const { scenarios } = useContent()

defineOptions({ name: 'HomeScenarios' })
</script>

<template>
  <section class="reviews">
    <div v-reveal class="heading">
      <SectionLabel>{{ scenarios.label }}</SectionLabel>
      <h2>{{ scenarios.title }}</h2>
    </div>
    <div v-for="group in scenarios.groups" :key="group[0].title" v-reveal class="belt">
      <div class="track">
        <div v-for="strip in 2" :key="strip" class="strip" :aria-hidden="strip === 2 ? true : undefined">
          <article v-for="card in group" :key="card.title" class="review">
            <small>{{ card.label }}</small>
            <h3>{{ card.title }}</h3>
            <p>{{ card.description }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
