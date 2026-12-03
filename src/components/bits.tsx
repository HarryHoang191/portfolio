import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'
import type { Metric, Shot } from '../data/projects'
import { prefersReducedMotion, useReveal } from './hooks'

/** Block that fades its `.rv` children in as it enters the viewport. */
export function Reveal({ as: Tag = 'div', className, children, ...rest }: { as?: ElementType; className?: string; children: ReactNode; [key: string]: unknown }) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * A section: a grey frame-style name on its top rule. With a title, the title stays on the left (in view on
 * wide screens) and the content runs on the right; without one, the content takes the full width.
 */
export function Section({ label, title, children }: { label: string; title?: ReactNode; children: ReactNode }) {
  return (
    <Reveal as="section" className={`sec${title ? ' sec--split' : ''}`}>
      <span className="tag">{label}</span>
      {title && <h2 className="h2 sec-title rv">{title}</h2>}
      <div className="sec-body">{children}</div>
    </Reveal>
  )
}

export function Figure({ shot }: { shot: Shot }) {
  return (
    <figure className={`shot${shot.wide ? ' shot--wide' : ''}${shot.half ? ' shot--half' : ''}`}>
      <div className="shot-frame">
        <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
      </div>
      {shot.caption && <figcaption>{shot.caption}</figcaption>}
    </figure>
  )
}

/** Counts to its value once, when scrolled into view. */
export function Counter({ metric }: { metric: Metric }) {
  const ref = useRef<HTMLSpanElement>(null)
  const start = metric.from ?? 0
  const fmt = (n: number) => n.toFixed(metric.decimals ?? 0)
  const [text, setText] = useState(() => fmt(prefersReducedMotion() ? metric.value : start))

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - t0) / 1400)
          const eased = 1 - Math.pow(1 - t, 3)
          setText(fmt(start + (metric.value - start) * eased))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <span ref={ref} className="metric-value">
      {text}
      {metric.suffix}
    </span>
  )
}

/** Notes for Hieu: what still needs confirming. Rendered in dev only. */
export function Todo({ title = 'To confirm before publishing', items }: { title?: string; items: string[] }) {
  if (!import.meta.env.DEV || !items.length) return null
  return (
    <aside className="todo">
      <b>DEV ONLY · {title}</b>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  )
}
