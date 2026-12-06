export interface ScrollRevealOptions {
  staggerChildren?: boolean
  staggerMs?: number
  rootMargin?: string
  threshold?: number
}

export function useScrollReveal(
  targets: Array<Ref<HTMLElement | null>>,
  options: ScrollRevealOptions = {},
) {
  const {
    staggerChildren = false,
    staggerMs = 120,
    rootMargin = '0px 0px -15% 0px',
    threshold = 0.05,
  } = options

  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (
      typeof window === 'undefined'
      || typeof IntersectionObserver === 'undefined'
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const elements = targets
      .map(target => target.value)
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight
    const pendingElements: HTMLElement[] = []

    for (const el of elements) {
      // Leave elements already in or above the viewport visible so hydration never flashes opacity: 0
      if (el.getBoundingClientRect().top < viewportHeight * 0.9) {
        continue
      }

      const items = staggerChildren
        ? Array.from(el.children).filter((child): child is HTMLElement => child instanceof HTMLElement)
        : [el]

      items.forEach((item, index) => {
        if (staggerChildren) {
          item.style.setProperty('--reveal-delay', `${index * staggerMs}ms`)
        }
        item.classList.add('scroll-reveal')
      })

      pendingElements.push(el)
    }

    if (pendingElements.length === 0) return

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          const items = staggerChildren
            ? Array.from(el.children).filter((child): child is HTMLElement => child instanceof HTMLElement)
            : [el]

          for (const item of items) {
            item.classList.add('is-visible')
          }
          observer?.unobserve(el)
        }
      },
      { rootMargin, threshold },
    )

    for (const el of pendingElements) {
      observer.observe(el)
    }
  })

  onUnmounted(() => {
    observer?.disconnect()
    observer = null
  })
}
