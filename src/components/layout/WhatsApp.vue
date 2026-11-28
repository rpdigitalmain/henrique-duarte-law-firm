<script setup>
import { useContent } from '../../content'
import { computed } from 'vue'
import Icon from '../ui/Icon.vue'
import { RouterLink } from 'vue-router'

const { site, whatsapp } = useContent()

const hasNumber = computed(() => /^[1-9]\d{6,14}$/.test(site.value.whatsapp))
</script>

<template>
  <a v-if="hasNumber" class="whatsapp-float" :href="'https://wa.me/' + site.whatsapp" :aria-label="whatsapp.chatLabel">
    <Icon name="whatsapp" />
  </a>
  <RouterLink v-else class="whatsapp-float" :to="whatsapp.to" :aria-label="whatsapp.contactLabel">
    <Icon name="whatsapp" />
  </RouterLink>
</template>
