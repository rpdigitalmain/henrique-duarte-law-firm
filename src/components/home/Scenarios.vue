<script setup>
import { scenarios } from '../../data/pages/home'
import SectionLabel from '../ui/SectionLabel.vue'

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
          <article
            v-for="(card, index) in [...group, ...group]"
            :key="index"
            class="review"
            :aria-hidden="index >= group.length ? true : undefined"
          >
            <small>{{ card.label }}</small>
            <h3>{{ card.title }}</h3>
            <p>{{ card.description }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
