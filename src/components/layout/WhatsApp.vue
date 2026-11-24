<script setup>
import { RouterLink } from 'vue-router'
import icon from '../../assets/images/whatsapp.svg'
import { site } from '../../data/site/site'
import { whatsapp } from '../../data/site/layout'

const hasNumber = /^[1-9]\d{6,14}$/.test(site.whatsapp)
</script>

<template>
  <a v-if="hasNumber" class="whatsapp-float" :href="'https://wa.me/' + site.whatsapp" :aria-label="whatsapp.chatLabel">
    <img :src="icon" width="28" height="28" alt="">
  </a>
  <RouterLink v-else class="whatsapp-float" to="/contact#contact" :aria-label="whatsapp.contactLabel">
    <img :src="icon" width="28" height="28" alt="">
  </RouterLink>
</template>
