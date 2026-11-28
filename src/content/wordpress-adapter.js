import { createContent, pages, settings } from './defaults.js'

const icons = new Set(['check', 'expand', 'conversation', 'principle', 'document', 'steps', 'phone', 'service', 'whatsapp'])

function httpUrl(value) {
  if (typeof value !== 'string') return ''
  try {
    const url = new URL(value)
    if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) return url.href
  } catch {
    return ''
  }
  return ''
}

export function fieldName(key) {
  return key.replace(/[A-Z]/g, (letter) => '_' + letter.toLowerCase())
}

function adapt(fallback, value, path = []) {
  const key = path.at(-1)
  if (path[0] === 'media' && fallback === null) {
    const url = httpUrl(value?.url)
    return url ? { url, alt: typeof value.alt === 'string' ? value.alt : '' } : fallback
  }
  if (Array.isArray(fallback)) {
    return fallback.map((item, index) => adapt(item, value?.[`item_${index + 1}`], [...path, String(index)]))
  }
  if (fallback && typeof fallback === 'object') {
    return Object.fromEntries(Object.entries(fallback).map(([name, item]) => [
      name, adapt(item, value?.[fieldName(name)], [...path, name]),
    ]))
  }
  if (typeof fallback === 'number') return typeof value === 'number' && Number.isFinite(value) ? value : fallback
  if (typeof value !== 'string') return fallback
  if (key === 'to') return /^\/(?![/\\])[^\\\s]*$/.test(value) ? value : fallback
  if (key === 'icon') return icons.has(value) ? value : fallback
  if (key === 'instagram' || key === 'linkedin') return httpUrl(value)
  if (key === 'email') return /^[^\s@?:#]+@[^\s@?:#]+\.[^\s@?:#]+$/.test(value) ? value : ''
  return value
}

function adaptRecords(defaults, records) {
  const fieldsBySlug = new Map(records.map((record) => [record.slug, record.acf]))
  return Object.fromEntries(Object.entries(defaults).map(([slug, fields]) => [slug, adapt(fields, fieldsBySlug.get(slug))]))
}

export function adaptWordPress({ pageRecords, settingsRecords, areaRecords, faqRecords }) {
  const categories = new Map()
  for (const { acf } of areaRecords) {
    const { category, heading, description } = acf ?? {}
    if (![category, heading, description].every((value) => typeof value === 'string' && value.trim())) continue
    if (!categories.has(category)) categories.set(category, [])
    categories.get(category).push({ title: heading, description })
  }
  const questions = faqRecords.flatMap(({ acf }) =>
    [acf?.question, acf?.answer].every((value) => typeof value === 'string' && value.trim())
      ? [{ question: acf.question, answer: acf.answer }]
      : [],
  )
  return createContent(
    adaptRecords(pages, pageRecords),
    adaptRecords(settings, settingsRecords),
    [...categories].map(([category, items]) => ({ category, items })),
    questions,
  )
}

