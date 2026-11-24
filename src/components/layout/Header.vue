<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { links, site } from '../../data/site'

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
      <div class="wrap">{{ site.city }} · {{ site.attendance }}</div>
    </div>
    <div class="wrap navline">
      <RouterLink to="/" aria-label="Home" @click="open = false">
        <img src="../../assets/images/placeholder.svg" alt="">
      </RouterLink>
      <button ref="toggle" class="menu-toggle" type="button" :aria-expanded="open" aria-controls="main-navigation" @click="open = !open">
        Menu
      </button>
      <nav id="main-navigation" aria-label="Main navigation" :class="{ open }">
        <RouterLink v-for="{ to, label } in links" :key="to" :to="to" @click="open = false">
          {{ label }}
        </RouterLink>
      </nav>
      <RouterLink class="phone" to="/contact" @click="open = false">
        <span aria-hidden="true">?</span>
        <div><small>Contact</small>Schedule a consultation</div>
      </RouterLink>
    </div>
  </header>
</template>
