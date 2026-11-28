import { home, carousel, slides, scenarios } from '../data/pages/home.js'
import { about } from '../data/pages/about.js'
import { servicesPage } from '../data/pages/services.js'
import { gallery } from '../data/pages/gallery.js'
import { faqPage } from '../data/pages/faq.js'
import { contactPage } from '../data/pages/contact.js'
import { site } from '../data/site/site.js'
import { homeLink, links } from '../data/site/navigation.js'
import { header, footer, breadcrumbLabel, whatsapp } from '../data/site/layout.js'
import { services } from '../data/shared/services.js'
import { faq, faqLabel } from '../data/shared/faq.js'
import { contact, contactForm } from '../data/shared/contact.js'
import { consultationSteps, consultationTools } from '../data/shared/consultations.js'

const seo = (description) => ({ title: '', description })

export const pages = {
  home: {
    home: { ...home, services: { ...home.services, to: '/#contact' } },
    carousel: { label: carousel.label }, slides, scenarios,
    seo: seo(slides.at(-1).description),
    media: { hero: null, consultations: null, process: null, chapters: [null, null, null] },
  },
  services: { servicesPage, seo: seo(servicesPage.hero.intro) },
  about: { about, seo: seo(about.hero.intro) },
  gallery: { gallery, seo: seo(gallery.hero.intro), media: { gallery: [null, null, null, null] } },
  faq: { faqPage, seo: seo(faqPage.hero.intro) },
  contact: { contactPage, seo: seo(contactPage.hero.intro) },
}

export const settings = {
  institutional: {
    site: { ...site, email: '', instagram: '', linkedin: '' },
    homeLink, links, headerCopy: { ...header, to: '/contact' }, footer, breadcrumbLabel,
    whatsapp: { ...whatsapp, to: '/contact#contact' },
    media: { logo: null, office: null },
  },
  shared: {
    contact, contactForm, consultationSteps, consultationTools, faqLabel,
    media: { contact: null, tools: consultationTools.map(() => null) },
  },
}

export function createContent(pageRecords = pages, settingsRecords = settings, practiceAreas = services, questions = faq) {
  const { institutional, shared } = settingsRecords
  const content = {
    ...institutional,
    ...shared,
    ...Object.assign({}, ...Object.values(pageRecords)),
    images: { ...institutional.media, ...shared.media, ...pageRecords.home.media, ...pageRecords.gallery.media },
    seo: Object.fromEntries(Object.entries(pageRecords).map(([slug, page]) => [slug, page.seo])),
    services: practiceAreas,
    faq: questions,
    carousel: { ...carousel, ...pageRecords.home.carousel },
    siteTitle: `${institutional.site.name} — ${institutional.site.practice}`,
  }
  delete content.media
  return content
}

export { services, faq }

