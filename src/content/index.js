import { reactive, readonly, toRefs } from 'vue'
import { createContent } from './defaults.js'
import { createWordPressSource } from './wordpress.js'

const apiUrl = import.meta.env.VITE_CMS_API_URL?.trim()
const source = apiUrl ? createWordPressSource(apiUrl) : undefined
const state = reactive({ content: createContent(), status: 'ready' })

export const contentState = readonly(state)
const fields = toRefs(contentState.content)

export function useContent() {
  return fields
}

export async function refreshContent() {
  if (!source || state.status === 'loading') return
  state.status = 'loading'
  try {
    Object.assign(state.content, await source.read())
    state.status = 'ready'
  } catch {
    state.status = 'unavailable'
  }
}

