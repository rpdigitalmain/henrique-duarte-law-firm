<script setup>
import { images } from '../config/images'
import Icon from '../../shared/ui/Icon.vue'
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { header as headerCopy } from '../config/layout'
import { homeLink, links } from '../config/navigation'
import { site } from '../config/site'
import Button from '../../shared/ui/Button.vue'
import ButtonLink from '../../shared/ui/ButtonLink.vue'
import SiteImage from '../../shared/ui/SiteImage.vue'

defineOptions({ name: 'SiteHeader' })

const header = ref(null)
const toggle = ref(null)
const open = ref(false)
const scrolled = ref(false)
let resizeObserver

function updateShadow() {
  scrolled.value = window.scrollY > 0
}

function updateHeight() {
  document.documentElement.style.setProperty('--header-height', header.value.offsetHeight + 'px')
}

function closeOnEscape(event) {
  if (event.key === 'Escape' && open.value) {
    open.value = false
    toggle.value.focus()
  }
}

onMounted(() => {
  updateHeight()
  updateShadow()
  resizeObserver = new ResizeObserver(updateHeight)
  resizeObserver.observe(header.value)
  window.addEventListener('scroll', updateShadow, { passive: true })
  window.addEventListener('pageshow', updateShadow)
  document.addEventListener('keydown', closeOnEscape)
})

onUnmounted(() => {
  resizeObserver.disconnect()
  window.removeEventListener('scroll', updateShadow)
  window.removeEventListener('pageshow', updateShadow)
  document.removeEventListener('keydown', closeOnEscape)
  document.documentElement.style.removeProperty('--header-height')
})
</script>

<template>
  <header ref="header" class="page-head" :class="{ 'is-scrolled': scrolled }">
    <div class="topline">
      <div class="wrap">{{ headerCopy.demoLabel }} · {{ site.city }} · {{ site.attendance }}</div>
    </div>
    <div class="wrap navline">
      <RouterLink :to="homeLink.to" :aria-label="homeLink.label" @click="open = false">
        <SiteImage :file="images.logoLight" />
      </RouterLink>
      <Button ref="toggle" class="menu-toggle" :aria-expanded="open" aria-controls="main-navigation" @click="open = !open">
        {{ headerCopy.menu }}
      </Button>
      <nav id="main-navigation" :aria-label="headerCopy.navigationLabel" :class="{ open }">
        <RouterLink v-for="{ to, label } in links" :key="to" :to="to" @click="open = false">
          {{ label }}
        </RouterLink>
      </nav>
      <ButtonLink class="phone" to="/contact" @click="open = false">
        <span aria-hidden="true"><Icon name="phone" /></span>
        <div><small>{{ headerCopy.contactLabel }}</small>{{ headerCopy.contactAction }}</div>
      </ButtonLink>
    </div>
  </header>
</template>
