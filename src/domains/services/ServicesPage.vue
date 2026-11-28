<script setup>
import Icon from '../../shared/ui/Icon.vue'
import PageHero from '../../shared/ui/PageHero.vue'
import { servicesPage } from './content'
import { consultationSteps } from './consultations'
import { services } from './practice-areas'

defineOptions({ name: 'ServicesPage' })
</script>

<template>
  <PageHero v-bind="servicesPage.hero" />
  <section class="pad wrap">
    <div v-reveal class="intro-center">
      <h2>{{ servicesPage.overview.title }}</h2>
      <p>{{ servicesPage.overview.intro }}</p>
    </div>
    <div class="legal-grid">
      <ul v-for="{ category, items } in services" :key="category">
        <li v-for="{ title, description } in items" :key="title" v-reveal>
          <span class="service-check"><Icon name="check" /></span>
          <h3>{{ title }}</h3>
          <p>{{ description }}</p>
        </li>
      </ul>
    </div>
  </section>
  <section class="pad paper">
    <div class="wrap">
      <ol class="method">
        <li v-for="{ title, description } in consultationSteps" :key="title" v-reveal>
          <h3>{{ title }}</h3>
          <p>{{ description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
