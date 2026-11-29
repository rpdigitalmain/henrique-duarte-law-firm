<script setup>
import { images } from '../config/images'
import { RouterLink } from 'vue-router'
import { links } from '../config/navigation'
import { site, siteTitle } from '../config/site'
import { footer } from '../config/layout'
import SiteImage from '../../shared/ui/SiteImage.vue'

defineOptions({ name: 'SiteFooter' })
</script>

<template>
  <footer>
    <div class="wrap footer-grid">
      <div v-reveal>
        <SiteImage :file="images.logoDark" class="logo" />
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
