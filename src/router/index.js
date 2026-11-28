import { createRouter, createWebHistory } from 'vue-router'
import { homeLink, links } from '../data/site/navigation'
import Home from '../views/Home.vue'
import Services from '../views/Services.vue'
import About from '../views/About.vue'
import Gallery from '../views/Gallery.vue'
import Faq from '../views/Faq.vue'
import Contact from '../views/Contact.vue'

const routes = [
  { path: homeLink.to, alias: '/index.html', name: 'home', component: Home, meta: { title: homeLink.label } },
  ...[
    [Services, 'services', '/servicos'],
    [About, 'about', '/sobre'],
    [Gallery, 'gallery', '/galeria'],
    [Faq, 'faq', '/perguntas-frequentes'],
    [Contact, 'contact', '/contato'],
  ].map(([component, name, legacyPath], index) => ({
    path: links[index].to,
    name,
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

export default router
