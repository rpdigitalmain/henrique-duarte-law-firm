import { pages, settings } from './defaults.js'
import { adaptWordPress } from './wordpress-adapter.js'

export function createWordPressSource(apiUrl, { fetcher = globalThis.fetch, timeout = 5_000 } = {}) {
  async function collection(resource, signal, params = {}) {
    const records = []
    let total = 1
    for (let page = 1; page <= total; page++) {
      const url = new URL(`${apiUrl.replace(/\/+$/, '')}/${resource}`, globalThis.location?.origin)
      url.search = new URLSearchParams({
        context: 'view', status: 'publish', per_page: '100', page: String(page),
        _fields: 'id,slug,status,acf', acf_format: 'standard', ...params,
      })
      const response = await fetcher(url, { credentials: 'omit', signal })
      if (!response.ok) throw new Error(`CMS response ${response.status}`)
      const batch = await response.json()
      if (!Array.isArray(batch)) throw new Error('Invalid CMS collection')
      records.push(...batch.filter((record) => record?.status === 'publish'))
      total = Number(response.headers.get('X-WP-TotalPages')) || 1
    }
    return records
  }

  async function read() {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout)
    const order = { orderby: 'menu_order', order: 'asc' }
    try {
      const [pageRecords, settingsRecords, areaRecords, faqRecords] = await Promise.all([
        collection('pages', controller.signal, { slug: Object.keys(pages).join(',') }),
        collection('institutional-content', controller.signal, { slug: Object.keys(settings).join(',') }),
        collection('practice-areas', controller.signal, order),
        collection('questions', controller.signal, order),
      ])
      if (!settingsRecords.some(({ slug, acf }) => slug === 'institutional' && acf?.site?.name)) {
        throw new Error('Institutional CMS content is missing')
      }
      return adaptWordPress({ pageRecords, settingsRecords, areaRecords, faqRecords })
    } finally {
      clearTimeout(timer)
      controller.abort()
    }
  }

  return { read }
}

