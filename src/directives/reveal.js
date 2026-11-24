const observer = typeof IntersectionObserver === 'undefined'
  ? null
  : new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        target.classList.add('reveal-in')
        observer.unobserve(target)
      }
    }
  }, { threshold: 0.04 })

export default {
  mounted(element) {
    observer?.observe(element)
  },
  unmounted(element) {
    observer?.unobserve(element)
  },
}
