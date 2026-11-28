<script setup>
import { useContent } from '../../content'
import { RouterLink } from 'vue-router'
import SiteImage from '../ui/SiteImage.vue'

const { images, links, site, siteTitle, footer } = useContent()

defineOptions({ name: 'SiteFooter' })
</script>

<template>
  <footer>
    <div class="wrap footer-grid">
      <div v-reveal>
        <SiteImage :file="images.logo" class="logo" />
        <p>{{ site.name }} | {{ footer.description }}</p>
      </div>
      <nav v-reveal :aria-label="footer.navigationLabel">
        <h3>{{ footer.navigationTitle }}</h3>
        <RouterLink v-for="{ to, label } in links" :key="to" :to="to">{{ label }}</RouterLink>
      </nav>
      <div v-reveal>
        <h3>{{ footer.contactTitle }}</h3>
        <p>{{ site.location }}</p>
        <p>{{ footer.appointment }}</p>
        <a v-if="site.email" :href="'mailto:' + site.email">{{ site.email }}</a>
        <a v-if="site.instagram" :href="site.instagram">Instagram</a>
        <a v-if="site.linkedin" :href="site.linkedin">LinkedIn</a>
        <div class="map-mini">
          <SiteImage :file="images.contact" />
          <small>{{ footer.locationLabel }}</small>
        </div>
      </div>
    </div>
    <div class="bottom">
      <div class="wrap">© {{ new Date().getFullYear() }} {{ siteTitle }}</div>
    </div>
  </footer>
</template>
