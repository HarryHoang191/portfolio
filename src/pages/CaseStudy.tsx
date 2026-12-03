import { useRef, useState, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Counter, Figure, Reveal, Section, Todo } from '../components/bits'
import { Loop } from '../components/Loop'
import { notesFor } from '../data/notes'
import { getProject, projects, type Cell, type Point, type Project, type Table } from '../data/projects'
import NotFound from './NotFound'

const delay = (i: number) => ({ '--i': i }) as CSSProperties
const two = (n: number) => String(n).padStart(2, '0')

function Points({ points }: { points: Point[] }) {
  return (
    <ul className="points rv" style={delay(2)}>
      {points.map((point) => (
        <li key={point.title}>
          <h3>{point.title}</h3>
          <p>{point.body}</p>
        </li>
      ))}
    </ul>
  )
}

function CellView({ cell }: { cell: Cell }) {
  if (typeof cell === 'string') return <>{cell}</>
  return (
    <span className="swatch-cell">
      <i className="swatch" style={{ background: cell.swatch }} aria-hidden />
      {cell.text}
    </span>
  )
}

function DataTable({ table }: { table: Table }) {
  return (
    <figure className="table-wrap rv" style={delay(1)}>
      <div className="table-scroll" tabIndex={0} role="region" aria-label={table.caption}>
        <table className="data">
          <thead>
            <tr>
              <td />
              {table.head.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.cells.map((cell, i) => (
                  <td key={i}>
                    <CellView cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>{table.caption}</figcaption>
    </figure>
  )
}

/** One switch flips every phone between the old build and the rebuilt screen. */
function Compare({ compare }: { compare: NonNullable<Project['compare']> }) {
  const [after, setAfter] = useState(true)
  return (
    <>
      <div className="seg rv" role="group" aria-label="Show the build before or after the redesign">
        <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>
          Before
        </button>
        <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>
          After
        </button>
      </div>
      <div className="shots shots--3 rv">
        {compare.pairs.map((pair) => (
          <figure key={pair.label} className="shot">
            <div className="shot-frame compare-stack">
              <img src={pair.before.src} alt={after ? '' : pair.before.alt} loading="lazy" decoding="async" style={{ opacity: after ? 0 : 1 }} />
              <img src={pair.after.src} alt={after ? pair.after.alt : ''} loading="lazy" decoding="async" style={{ opacity: after ? 1 : 0 }} />
            </div>
            <figcaption>
              {pair.label} · {after ? 'after' : 'before'}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  )
}

/** Plays a capture of each celebration on tap. Nothing downloads until one is chosen. */
function Moments({ moments }: { moments: NonNullable<Project['moments']> }) {
  const [active, setActive] = useState<string | null>(null)
  const video = useRef<HTMLVideoElement>(null)
  const current = moments.items.find((m) => m.id === active) ?? moments.items[1] ?? moments.items[0]
  const play = (id: string) => {
    if (id === active && video.current) {
      video.current.currentTime = 0
      void video.current.play()
    }
    setActive(id)
  }
  return (
    <div className="moments rv" style={delay(2)}>
      <div className="moments-stage">
        <video key={active ?? 'idle'} ref={video} muted playsInline autoPlay={active !== null} preload="none" poster={`${current.src}.webp`} aria-label={`${current.title} celebration`}>
          {active !== null && (
            <>
              <source src={`${current.src}.av1.mp4`} type='video/mp4; codecs="av01.0.05M.08"' />
              <source src={`${current.src}.mp4`} type="video/mp4" />
            </>
          )}
        </video>
      </div>
      <div className="moments-list">
        {moments.items.map((m) => (
          <button key={m.id} type="button" aria-pressed={active === m.id} onClick={() => play(m.id)}>
            <strong>
              {m.title} <span aria-hidden>{active === m.id ? '↻' : '▸'}</span>
            </strong>
            <span>{m.body}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const p = getProject(slug)
  if (!p) return <NotFound />

  const index = projects.indexOf(p)
  const next = projects[(index + 1) % projects.length]
  const nextShot = next.preview?.[0]
  const facts = [
    ['Role', p.role],
    ['Client', p.client],
    ['Platforms', p.platforms],
    ['Year', p.year],
    ['Status', p.status],
  ]

  return (
    <article key={p.slug}>
      <header className="cs-head">
        <Link to={{ pathname: '/', hash: '#work' }} className="back" viewTransition>
          <span aria-hidden>←</span> All work
        </Link>
        <div className="cs-main">
          <p className="cs-kicker fade">
            <i className="dot" style={{ background: p.color }} aria-hidden />
            {two(index + 1)} / {two(projects.length)} · {p.title}
          </p>
          <h1 className="h0">
            <span className="line">
              <span style={delay(0)}>{p.headline[0]}</span>
            </span>
            <span className="line">
              <span className="dim" style={delay(1)}>
                {p.headline[1]}
              </span>
            </span>
          </h1>
        </div>
        <div className="cs-side">
          <p className="lead fade" style={delay(3)}>
            {p.lede}
          </p>
          <dl className="facts fade" style={delay(4)}>
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <Todo items={notesFor(p.slug)} />
        </div>
      </header>

      {p.hero ? (
        <figure id="screens" className="stage stage--row fade" style={delay(5)}>
          <div className="hero-row">
            {p.hero.shots.map((shot) => (
              <div key={shot.src} className="hero-phone">
                <img src={shot.src} alt={shot.alt} decoding="async" />
                <span>{shot.caption}</span>
              </div>
            ))}
          </div>
          <figcaption className="stage-note">{p.hero.note}</figcaption>
        </figure>
      ) : (
        <figure id="screens" className="stage fade" style={delay(5)}>
          <div className="stage-band" style={{ background: p.stage }}>
            <div className={`stage-loop${p.device === 'desk' ? ' is-desk' : ''}`}>
              <Loop src={p.loop.src} label={p.title} eager />
            </div>
          </div>
          <figcaption className="stage-note">{p.loop.note}</figcaption>
        </figure>
      )}

      {p.context && (
        <Section label="Before" title={p.context.title}>
          <div className="prose rv" style={delay(1)}>
            {p.context.body.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Section>
      )}

      {p.myRole && (
        <Section label="My role">
          <div className="prose prose--lead rv">
            {p.myRole.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Section>
      )}

      <Section label="The problem" title={p.problem.title}>
        <div className="prose rv" style={delay(1)}>
          <p>{p.problem.body}</p>
        </div>
        <Points points={p.problem.points} />
      </Section>

      {p.compare && (
        <Section label="Before and after" title={p.compare.title}>
          <div className="prose rv" style={delay(1)}>
            <p>{p.compare.body}</p>
          </div>
          <Compare compare={p.compare} />
        </Section>
      )}

      <Section label="Decisions">
        <ol className="decisions">
          {p.decisions.map((d, i) => (
            <Reveal as="li" key={d.title} className="decision">
              <div className="decision-head">
                <span className="num rv">
                  {two(i + 1)} / {two(p.decisions.length)}
                </span>
                <h3 className="h3 rv">{d.title}</h3>
              </div>
              <div className="decision-body">
                <div className="prose rv" style={delay(1)}>
                  <p>{d.body}</p>
                </div>
                {d.table && <DataTable table={d.table} />}
                {d.shots.length > 0 && (
                  <div className={`shots rv${d.shots.some((s) => s.wide || s.half) ? ' shots--wide' : ''}`} style={delay(2)}>
                    {d.shots.map((shot) => (
                      <Figure key={shot.src} shot={shot} />
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {p.chapter && (
        <Section label={p.chapter.label} title={p.chapter.title}>
          <div className={p.chapter.loop ? 'chapter' : undefined}>
            <div>
              <div className="prose rv" style={delay(1)}>
                <p>{p.chapter.body}</p>
              </div>
              <Points points={p.chapter.points} />
            </div>
            {p.chapter.loop && (
              <figure className="chapter-loop rv" style={{ ...delay(2), background: p.stage }}>
                <Loop src={p.loop.src} label={p.title} />
              </figure>
            )}
          </div>
        </Section>
      )}

      {p.moments && (
        <Section label="Motion" title={p.moments.title}>
          <div className="prose rv" style={delay(1)}>
            <p>{p.moments.body}</p>
          </div>
          <Moments moments={p.moments} />
        </Section>
      )}

      {p.gallery && (
        <Section label={p.gallery.label} title={p.gallery.title}>
          <div className="prose rv" style={delay(1)}>
            <p>{p.gallery.body}</p>
          </div>
          <div className={`shots rv${p.gallery.shots.some((s) => s.wide) ? ' shots--wide' : ' shots--4'}`} style={delay(2)}>
            {p.gallery.shots.map((shot) => (
              <Figure key={shot.src + shot.caption} shot={shot} />
            ))}
          </div>
        </Section>
      )}

      <Section label="How it was made" title={p.made.title}>
        <div className="prose rv" style={delay(1)}>
          <p>{p.made.body}</p>
        </div>
        <ol className="points points--steps rv" style={delay(2)}>
          {p.made.steps.map((step) => (
            <li key={step.title}>
              <span className="tool">{step.tool}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Outcome" title={p.outcome.title}>
        {p.outcome.metrics && (
          <div className="metrics rv" style={delay(1)}>
            {p.outcome.metrics.map((m) => (
              <div className="metric" key={m.label}>
                <Counter metric={m} />
                <span className="metric-label">
                  {m.label}
                  {m.from !== undefined && (
                    <span className="dim">
                      {' '}
                      · from {m.from}
                      {m.suffix}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        )}
        <div className="prose rv" style={delay(2)}>
          {p.outcome.body.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Section>

      {p.reflection && (
        <Section label="Reflection" title={p.reflection.title}>
          <Points points={p.reflection.points} />
        </Section>
      )}

      <Link className="sec next" to={`/work/${next.slug}`} viewTransition>
        <span className="tag">Next project</span>
        <span className="next-row">
          <span className="next-title">
            {next.title} <i aria-hidden>→</i>
          </span>
          <span className={`next-shot${next.device === 'desk' ? ' is-desk' : ''}`} aria-hidden style={{ background: nextShot?.bg ?? next.stage }}>
            <img src={nextShot?.src ?? `${next.loop.src}.webp`} alt="" loading="lazy" className={nextShot ? 'is-phone' : undefined} />
          </span>
        </span>
        <span className="next-k">{next.summary}</span>
      </Link>
    </article>
  )
}
