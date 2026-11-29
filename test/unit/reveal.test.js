import assert from 'node:assert/strict'
import test from 'node:test'

test('reveals only visible elements and releases observed elements', async (t) => {
  let notify
  const observed = new Set()
  const original = Object.getOwnPropertyDescriptor(globalThis, 'IntersectionObserver')
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'IntersectionObserver', original)
    else delete globalThis.IntersectionObserver
  })
  globalThis.IntersectionObserver = class {
    constructor(callback) {
      notify = callback
    }
    observe(element) {
      observed.add(element)
    }
    unobserve(element) {
      observed.delete(element)
    }
  }

  const { default: reveal } = await import('../../src/shared/directives/reveal.js?observer')
  const visible = { classList: new Set() }
  const hidden = { classList: new Set() }
  reveal.mounted(visible)
  reveal.mounted(hidden)
  assert.deepEqual(observed, new Set([visible, hidden]))

  notify([
    { target: hidden, isIntersecting: false },
    { target: visible, isIntersecting: true },
  ])
  assert.ok(visible.classList.has('reveal-in'))
  assert.equal(hidden.classList.size, 0)
  assert.deepEqual(observed, new Set([hidden]))

  reveal.unmounted(hidden)
  assert.equal(observed.size, 0)
})
