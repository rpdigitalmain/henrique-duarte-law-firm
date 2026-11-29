import { createRouter, createWebHistory } from 'vue-router'
import { homeLink, links } from '../config/navigation'
import { siteTitle } from '../config/site'
import Home from '../../domains/home/HomePage.vue'
import Services from '../../domains/services/ServicesPage.vue'
import About from '../../domains/about/AboutPage.vue'
import Gallery from '../../domains/gallery/GalleryPage.vue'
import Faq from '../../domains/faq/FaqPage.vue'
import Contact from '../../domains/contact/ContactPage.vue'

const routes = [
  { path: homeLink.to, alias: '/index.html', name: 'home', component: Home, meta: { title: homeLink.label } },
  ...[
    [Services, '/servicos'],
    [About, '/sobre'],
    [Gallery, '/galeria'],
    [Faq, '/perguntas-frequentes'],
    [Contact, '/contato'],
  ].map(([component, legacyPath], index) => ({
    path: links[index].to,
    alias: [legacyPath, legacyPath + '.html'],
    component,
    meta: { title: links[index].label },
  })),
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const legacyAnchors = {
  '#abertura': '#intro',
  '#sobre': '#about',
  '#areas': '#services',
  '#equipe': '#tools',
  '#contato': '#contact',
  '#ambiente': '#office-tour',
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return { ...savedPosition, behavior: 'instant' }

    if (to.hash) {
      const top = document.querySelector('.page-head')?.offsetHeight ?? 0
      return { el: legacyAnchors[to.hash] ?? to.hash, top }
    }

    return { top: 0, behavior: 'instant' }
  },
})

router.beforeEach((to) => {
  if (to.name === 'home' && (legacyAnchors[to.hash] ?? to.hash) === '#about') {
    return { path: '/about', query: to.query, hash: '#about', replace: true }
  }
})

router.afterEach((to, from, failure) => {
  if (!failure) document.title = `${to.meta.title} | ${siteTitle}`
})

export default router
