import { onMounted, onUnmounted, ref } from 'vue'

export function useInView(options = {}) {
  const target = ref(null)
  const isInView = ref(false)
  const reduceMotion = ref(false)

  let observer

  onMounted(() => {
    reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion.value) {
      isInView.value = true
      return
    }

    if (!target.value || typeof IntersectionObserver === 'undefined') {
      isInView.value = true
      return
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          isInView.value = true
          observer?.disconnect()
        }
      },
      {
        rootMargin: options.rootMargin ?? '0px',
        threshold: options.threshold ?? 0,
      },
    )

    observer.observe(target.value)
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { target, isInView, reduceMotion }
}
