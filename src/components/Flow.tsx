import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { projects, type Project } from '../data/projects'
import { Loop } from './Loop'

/*
  The hero's picture: the products laid out as two prototype flows, the dashboards first and then
  the phone apps. Each frame plays the product's real loop and opens its case study; the links
  between frames draw in the way Figma draws a prototype connection, from a handle on one frame to
  an arrow on the next.
*/
const FLOWS: { name: string; label: string; desk: boolean }[] = [
  { name: 'Flow 1', label: 'Dashboards', desk: true },
  { name: 'Flow 2', label: 'Mobile', desk: false },
]

export function Flow() {
  let n = 0
  return (
    <div className="flows">
      {FLOWS.map((flow) => {
        const list = projects.filter((p) => (p.device === 'desk') === flow.desk)
        return (
          <ol key={flow.name} className={`flow${flow.desk ? ' flow--desk' : ''}`} aria-label={`${flow.name}: ${flow.label}`}>
            {list.map((p: Project, i) => (
              <li key={p.slug} className="flow-item" style={{ '--i': n++ } as CSSProperties}>
                <p className="flow-name">
                  {i === 0 && (
                    <span className="flow-start" aria-hidden>
                      <svg viewBox="0 0 10 10" width={7} height={7}>
                        <path d="M2 1v8l7-4z" />
                      </svg>
                      {flow.name}
                    </span>
                  )}
                  <Link to={`/work/${p.slug}`} viewTransition>
                    {p.title}
                  </Link>
                </p>
                <div className="flow-frame">
                  <div className="flow-screen" style={{ background: p.stage }}>
                    <Loop src={p.loop.src} label={p.title} eager />
                  </div>
                  {i < list.length - 1 && (
                    <span className="flow-link" aria-hidden>
                      <i />
                    </span>
                  )}
                </div>
                <p className="flow-short">
                  {p.short} <span>{p.year}</span>
                </p>
              </li>
            ))}
          </ol>
        )
      })}
    </div>
  )
}
