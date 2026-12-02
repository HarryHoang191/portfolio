import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { Loop } from './Loop'

/*
  The hero's picture: the four products laid out as one prototype flow. Each frame plays the
  product's real loop and opens its case study; the links between frames draw in the way Figma
  draws a prototype connection, from a handle on one frame to an arrow on the next.
*/
export function Flow() {
  return (
    <ol className="flow" aria-label="The four products">
      {projects.map((p, i) => (
        <li key={p.slug} className="flow-item" style={{ '--i': i } as CSSProperties}>
          <p className="flow-name">
            {i === 0 && (
              <span className="flow-start" aria-hidden>
                <svg viewBox="0 0 10 10" width={7} height={7}>
                  <path d="M2 1v8l7-4z" />
                </svg>
                Flow 1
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
            {i < projects.length - 1 && (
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
}
