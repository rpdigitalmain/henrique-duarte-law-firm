<script setup>
import { RouterLink } from 'vue-router'
import { links, site } from '../../data/site'

defineOptions({ name: 'SiteFooter' })
</script>

<template>
  <footer>
    <div class="wrap footer-grid">
      <div v-reveal>
        <img class="logo" src="../../assets/images/placeholder.svg" alt="">
        <p>{{ site.name }} | Family law and contracts. Fictional profile for demonstration purposes.</p>
      </div>
      <nav v-reveal aria-label="Footer navigation">
        <h3>Navigation</h3>
        <RouterLink v-for="{ to, label } in links" :key="to" :to="to">{{ label }}</RouterLink>
      </nav>
      <div v-reveal>
        <h3>Contact</h3>
        <p>{{ site.location }}</p>
        <p>Consultations by appointment</p>
        <div class="map-mini">
          <img src="../../assets/images/placeholder.svg" alt="">
          <small>Office location</small>
        </div>
      </div>
    </div>
    <div class="bottom">
      <div class="wrap">© {{ new Date().getFullYear() }} {{ site.name }} — Law Practice</div>
    </div>
  </footer>
</template>
