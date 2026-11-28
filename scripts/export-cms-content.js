import { stdout } from 'node:process'
import { faq, pages, services, settings } from '../src/content/defaults.js'
import { fieldName } from '../src/content/wordpress-adapter.js'
import { links, homeLink } from '../src/data/site/navigation.js'

const records = []
const groups = []

function describe(name, value, parent, media = false) {
  const key = `field_${parent}_${name}`
  const label = name.replaceAll('_', ' ').replace(/^./, (letter) => letter.toUpperCase())
  const field = { key, name, label }
  if (media && value === null) {
    field.type = 'image'
    field.return_format = 'array'
  } else if (value && typeof value === 'object') {
    const children = Array.isArray(value) ? value.map((item, index) => [`item_${index + 1}`, item]) : Object.entries(value)
    field.type = 'group'
    field.layout = 'block'
    field.sub_fields = children.map(([child, item]) => describe(fieldName(child), item, `${parent}_${name}`, media || name === 'media'))
  } else {
    field.type = typeof value === 'number' ? 'number'
      : name === 'email' ? 'email'
        : ['instagram', 'linkedin'].includes(name) ? 'url'
          : value.length > 85 || ['description', 'intro', 'answer'].includes(name) ? 'textarea' : 'text'
    if (field.type === 'textarea') field.new_lines = ''
  }
  return field
}

function values(fields, source) {
  const input = Object.fromEntries(Object.entries(source).map(([key, value]) => [
    Array.isArray(source) ? `item_${Number(key) + 1}` : fieldName(key), value,
  ]))
  return Object.fromEntries(fields.filter(({ type }) => type !== 'image').map((field) => [
    field.key,
    field.type === 'group' ? values(field.sub_fields, input[field.name]) : input[field.name],
  ]))
}

function group(type, slug, title, sample) {
  const key = `hd_${slug ?? type}`
  const fields = Object.entries(sample).map(([name, value]) => describe(fieldName(name), value, key))
  const location = [{ param: 'post_type', operator: '==', value: type }]
  if (slug) location.push({ param: 'hd_content_slug', operator: '==', value: slug })
  groups.push({ key: `group_${key}`, title, fields, location: [location], show_in_rest: 1, active: true })
  return fields
}

function record(type, slug, title, fields, data, menu_order = 0) {
  records.push({ type, slug, title, menu_order, values: values(fields, data) })
}

const pageTitles = new Map([homeLink, ...links].map(({ to, label }) => [to.slice(1) || 'home', label]))
for (const [slug, data] of Object.entries(pages)) {
  const title = pageTitles.get(slug)
  record('page', slug, title, group('page', slug, title, data), data)
}
for (const [slug, data] of Object.entries(settings)) {
  const title = slug === 'institutional' ? 'Configurações institucionais' : 'Conteúdo compartilhado'
  record('hd_institutional', slug, title, group('hd_institutional', slug, title, data), data)
}

const areaFields = group('hd_practice_area', null, 'Área de atuação', { category: '', heading: '', description: '' })
let order = 0
for (const { category, items } of services) {
  for (const { title, description } of items) {
    order += 10
    record('hd_practice_area', `area-${order}`, title, areaFields, { category, heading: title, description }, order)
  }
}
const faqFields = group('hd_question', null, 'Pergunta frequente', { question: '', answer: '' })
faq.forEach((entry, index) => {
  const order = (index + 1) * 10
  record('hd_question', `faq-${order}`, entry.question, faqFields, entry, order)
})

stdout.write(JSON.stringify({ groups, records }, null, 2) + '\n')

