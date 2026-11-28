<script setup>
import Icon from '../../shared/ui/Icon.vue'
import { RouterLink } from 'vue-router'
import { site } from '../config/site'
import { whatsapp } from '../config/layout'

const hasNumber = /^[1-9]\d{6,14}$/.test(site.whatsapp)
</script>

<template>
  <a v-if="hasNumber" class="whatsapp-float" :href="'https://wa.me/' + site.whatsapp" :aria-label="whatsapp.chatLabel">
    <Icon name="whatsapp" />
  </a>
  <RouterLink v-else class="whatsapp-float" to="/contact#contact" :aria-label="whatsapp.contactLabel">
    <Icon name="whatsapp" />
  </RouterLink>
</template>
