<script setup>
import { images } from '../data/site/images'
import Icon from '../components/ui/Icon.vue'
import PageHero from '../components/shared/PageHero.vue'
import { about } from '../data/pages/about'
import { consultationTools } from '../data/shared/consultations'
import { site } from '../data/site/site'
import SiteImage from '../components/ui/SiteImage.vue'
import SectionLabel from '../components/ui/SectionLabel.vue'

defineOptions({ name: 'AboutPage' })
</script>

<template>
  <PageHero v-bind="about.hero" />
  <section class="office pad">
    <div class="wrap two">
      <div v-reveal class="office-photo">
        <SiteImage :file="images.office" />
        <b>{{ site.region }}</b>
      </div>
      <div v-reveal>
        <SectionLabel>{{ about.story.label }}</SectionLabel>
        <h2>{{ about.story.title }}</h2>
        <p v-for="paragraph in about.story.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
  </section>
  <section class="pad paper">
    <div class="wrap">
      <div class="principles">
        <article v-for="{ title, description } in about.principles" :key="title" v-reveal>
          <span aria-hidden="true"><Icon name="principle" /></span>
          <div>
            <h3>{{ title }}</h3>
            <p>{{ description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
  <section class="pad wrap">
    <div v-reveal class="intro-center">
      <SectionLabel>{{ about.tools.label }}</SectionLabel>
      <h2>{{ about.tools.title }}</h2>
      <p>{{ about.tools.intro }}</p>
    </div>
    <div class="staff">
      <article v-for="({ title, label, description }, index) in consultationTools" :key="title" v-reveal>
        <SiteImage :file="images.tools[index]" />
        <div>
          <h3>{{ title }}</h3>
          <small>{{ label }}</small>
          <p>{{ description }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
