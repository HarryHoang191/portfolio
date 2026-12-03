import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { boards, frameCount, type Frame } from '../data/board'
import { projects } from '../data/projects'

/*
  The case studies as a Figma file browser: one file per product, its cover made of real
  screens from the workspace, its name, what it is and how many frames it holds.
*/

const take = (slug: string, group: string, n: number) => boards[slug].find((g) => g.name === group)!.frames.slice(0, n)

const COVERS: Record<string, { frames: Frame[]; dark?: boolean }> = {
  hamlet: { frames: take('hamlet', 'Booking and checkout', 1) },
  'talent-hub': { frames: take('talent-hub', 'Screens', 1) },
  'club-lime': { frames: take('club-lime', 'Round 4 · Campaign', 3), dark: true },
  'viva-echarge': { frames: take('viva-echarge', 'One scan', 3) },
  'supp-society': { frames: take('supp-society', 'After, in Flutter', 3) },
  'lc-pharmacy': { frames: take('lc-pharmacy', 'Redesign', 1) },
}

export function Files() {
  const total = projects.reduce((n, p) => n + frameCount(p.slug), 0)
  return (
    <div className="files">
      <p className="files-bar">
        <span>
          <svg viewBox="0 0 16 16" width={12} height={12} aria-hidden>
            <path d="M1.5 3.5h5l1.5 1.5h6.5v8.5h-13z" />
          </svg>
          Portfolio
        </span>
        <span className="files-count">
          {projects.length} files · {total} frames
        </span>
      </p>
      <ul className="files-grid">
        {projects.map((p, i) => {
          const cover = COVERS[p.slug]
          return (
            <li key={p.slug} className="rv" style={{ '--i': i + 1 } as CSSProperties}>
              <Link to={`/work/${p.slug}`} className="file" viewTransition>
                <span className={`file-cover${cover?.dark ? ' is-dark' : ''}${cover?.frames.length === 1 ? ' is-wide' : ''}`}>
                  {cover?.frames.map((f) => (
                    <img key={f.src} src={f.src} alt="" loading="lazy" decoding="async" style={{ '--r': f.ratio } as CSSProperties} />
                  ))}
                </span>
                <span className="file-meta">
                  <span className="file-icon" aria-hidden />
                  <span className="file-text">
                    <span className="file-name">{p.title}</span>
                    <span className="file-sub">
                      {p.short} · {frameCount(p.slug)} frames
                    </span>
                  </span>
                  <span className="file-open" aria-hidden>
                    ↗
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
