<script setup>
import PageHero from '../components/shared/PageHero.vue'
import { services } from '../data/services'

defineOptions({ name: 'ServicesPage' })
</script>

<template>
  <PageHero label="Practice areas" title="Family law, contracts, and agreements" intro="From working out parenting arrangements to reviewing a work proposal, each consultation starts with the decision you need to make." />
  <section class="pad wrap">
    <div v-reveal class="intro-center">
      <h2>What would you like to talk about?</h2>
      <p>Here are some of the matters I help with.</p>
    </div>
    <div class="legal-grid">
      <ul v-for="{ category, items } in services" :key="category">
        <li v-for="{ title, description } in items" :key="title" v-reveal>
          <h3>{{ title }}</h3>
          <p>{{ description }}</p>
        </li>
      </ul>
    </div>
  </section>
  <section class="pad paper">
    <div class="wrap">
      <ol class="method">
        <li v-reveal>
          <h3>Listen</h3>
          <p>Tell me what happened and what you’d like to resolve.</p>
        </li>
        <li v-reveal>
          <h3>Organize</h3>
          <p>We sort through the documents and put together a timeline.</p>
        </li>
        <li v-reveal>
          <h3>Evaluate</h3>
          <p>We discuss your options and what each one would mean for you.</p>
        </li>
        <li v-reveal>
          <h3>Agree</h3>
          <p>We put the scope of work, fees, and next steps in writing.</p>
        </li>
        <li v-reveal>
          <h3>Follow up</h3>
          <p>When something changes, I explain what it means and what needs your attention.</p>
        </li>
      </ol>
    </div>
  </section>
</template>
