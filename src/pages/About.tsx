import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Reveal, Section, Todo } from '../components/bits'
import { notesFor } from '../data/notes'
import { site } from '../data/site'

const delay = (i: number) => ({ '--i': i }) as CSSProperties

export default function About() {
  return (
    <>
      <header className="hero about-hero">
        <div>
          <p className="cs-kicker fade">About</p>
          <h1 className="h0">
            <span className="line">
              <span style={delay(0)}>A product designer</span>
            </span>
            <span className="line">
              <span className="dim" style={delay(1)}>
                who ships the prototype too.
              </span>
            </span>
          </h1>
        </div>
        <figure className="portrait fade" style={delay(3)}>
          <img src={site.portrait} alt={`Portrait of ${site.name}`} width={800} height={1000} />
        </figure>
      </header>

      <Section label="Story">
        <div className="prose prose--lead rv">
          {site.story.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <Todo title="About copy" items={notesFor('about')} />
      </Section>

      <Section label="Working with AI" title="Faster hands, same judgement.">
        <ul className="points rv" style={delay(1)}>
          {site.principles.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Reveal as="section" className="sec">
        <span className="tag">Experience</span>
        <ul className="cells">
          {site.experience.map((e, i) => (
            <li key={e.company} className={`rv${i === 0 ? ' is-now' : ''}`} style={delay(i)}>
              <span className="num">A{i + 1}</span>
              <h3>{e.company}</h3>
              <span className="cap">{e.role}</span>
              <p>{e.period}</p>
            </li>
          ))}
        </ul>
        <ul className="tools rv" style={delay(2)} aria-label="Tools">
          {site.tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="btns rv" style={delay(3)}>
          <a className="btn" href={site.resumeUrl} target="_blank" rel="noreferrer">
            Résumé <i aria-hidden>↗</i>
          </a>
          <Link className="btn btn--line" to="/contact" viewTransition>
            Say hello <i aria-hidden>→</i>
          </Link>
        </p>
      </Reveal>
    </>
  )
}
