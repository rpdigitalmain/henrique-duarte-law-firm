<script setup>
import { images } from '../data/site/images'
import Icon from '../components/ui/Icon.vue'
import { RouterLink } from 'vue-router'
import Hero from '../components/home/Hero.vue'
import Scenarios from '../components/home/Scenarios.vue'
import ContactSection from '../components/shared/ContactSection.vue'
import { home } from '../data/pages/home'
import { consultationSteps, consultationTools } from '../data/shared/consultations'
import { services } from '../data/shared/services'
import { site } from '../data/site/site'
import SiteImage from '../components/ui/SiteImage.vue'
import SectionLabel from '../components/ui/SectionLabel.vue'

defineOptions({ name: 'HomePage' })
</script>

<template>
  <Hero />
  <section class="features pad">
    <div class="wrap feature-list">
      <article v-for="{ title, icon, description } in home.features" :key="title" v-reveal>
        <i><Icon :name="icon" /></i>
        <div>
          <h3>{{ title }}</h3>
          <p>{{ description }}</p>
        </div>
      </article>
    </div>
  </section>
  <section class="office pad paper" id="about">
    <div class="wrap two">
      <div v-reveal class="office-photo">
        <SiteImage :file="images.office" />
        <b>{{ site.city }}</b>
      </div>
      <div v-reveal>
        <SectionLabel>{{ home.about.label }}</SectionLabel>
        <h2>{{ home.about.title }}</h2>
        <p v-for="paragraph in home.about.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
  </section>
  <section class="partners pad wrap">
    <div v-reveal class="heading">
      <SectionLabel>{{ home.background.label }}</SectionLabel>
      <h2>{{ home.background.title }}</h2>
      <p>{{ home.background.intro }}</p>
    </div>
    <div class="partner-grid">
      <article v-for="({ title, label, description }, index) in home.background.chapters" :key="title" v-reveal>
        <SiteImage :file="images.chapters[index]" />
        <div>
          <h3>{{ title }}</h3>
          <small>{{ label }}</small>
          <p>{{ description }}</p>
        </div>
      </article>
    </div>
  </section>
  <section class="areas pad paper" id="services">
    <div class="wrap">
      <SectionLabel>{{ home.services.label }}</SectionLabel>
      <h2>{{ home.services.title }}</h2>
      <p>{{ home.services.intro }}</p>
      <div class="area-grid">
        <template v-for="{ category, items } in services" :key="category">
          <article v-for="{ title, description } in items" :key="title" v-reveal>
            <i aria-hidden="true"><Icon name="service" /></i>
            <div>
              <small>{{ category }}</small>
              <h3>{{ title }}</h3>
              <p>{{ description }}</p>
              <RouterLink to="/#contact">{{ home.services.action }}</RouterLink>
            </div>
          </article>
        </template>
      </div>
    </div>
  </section>
  <section class="stats pad">
    <div class="wrap two">
      <div v-reveal>
        <SectionLabel>{{ home.consultations.label }}</SectionLabel>
        <h2>{{ home.consultations.title }}</h2>
        <dl>
          <div v-for="{ label, value } in home.consultations.stats" :key="label">
            <dt>{{ label }}</dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
      </div>
      <SiteImage :file="images.consultations" v-reveal />
    </div>
  </section>
  <section class="steps pad paper">
    <div class="wrap two">
      <div v-reveal>
        <SectionLabel>{{ home.process.label }}</SectionLabel>
        <h2>{{ home.process.title }}</h2>
        <p>{{ home.process.intro }}</p>
        <ol>
          <li v-for="{ title, description } in consultationSteps" :key="title">
            <h3>{{ title }}</h3>
            <p>{{ description }}</p>
          </li>
        </ol>
      </div>
      <SiteImage :file="images.process" v-reveal />
    </div>
  </section>
  <section class="team wrap" id="tools">
    <SectionLabel>{{ home.tools.label }}</SectionLabel>
    <h2>{{ home.tools.title }}</h2>
    <p class="team-intro">{{ home.tools.intro }}</p>
    <div class="people">
      <figure v-for="({ title, label }, index) in consultationTools" :key="title" v-reveal>
        <SiteImage :file="images.tools[index]" />
        <figcaption>
          {{ title }}
          <small>{{ label }}</small>
        </figcaption>
      </figure>
    </div>
  </section>
  <Scenarios />
  <ContactSection />
</template>
