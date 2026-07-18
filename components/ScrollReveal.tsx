'use client'

import { useEffect } from 'react'

/**
 * Adds a subtle fade-up as elements enter the viewport.
 * - Marks <html> with `reveal-on` so the hidden state only applies when JS runs.
 * - A safety timeout force-reveals everything after 1.6s, so a missed
 *   IntersectionObserver callback can never leave content stuck invisible.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (els.length === 0) return

    root.classList.add('reveal-on')

    const revealAll = () => els.forEach((el) => el.classList.add('is-visible'))

    if (!('IntersectionObserver' in window)) {
      revealAll()
      return
    }

    const io = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.1 },
    )

    els.forEach((el) => io.observe(el))

    // Safety net: never let anything stay hidden.
    const fallback = window.setTimeout(revealAll, 1600)

    return () => {
      io.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  return null
}
