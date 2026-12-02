import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Adds `is-in` once the element scrolls into view. Pair with the `.rv` classes in index.css. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.classList.add('is-in')
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.classList.add('is-in')
        io.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

/** True while the element is near or in the viewport. `margin` widens the window, e.g. to start loading early. */
export function useNearView<T extends HTMLElement>(margin = '0px', threshold = 0) {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: margin, threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [margin, threshold])
  return [ref, near] as const
}

/** Calls `fn` every `ms` while `on` is true, the tab is visible and motion is allowed. */
export function useTick(fn: () => void, ms: number, on: boolean) {
  const saved = useRef(fn)
  useEffect(() => {
    saved.current = fn
  })
  useEffect(() => {
    if (!on || prefersReducedMotion()) return
    const id = setInterval(() => {
      if (!document.hidden) saved.current()
    }, ms)
    return () => clearInterval(id)
  }, [ms, on])
}
