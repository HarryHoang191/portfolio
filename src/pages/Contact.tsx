import type { CSSProperties } from 'react'
import { Todo } from '../components/bits'
import { SydneyTime } from '../components/Clock'
import { site } from '../data/site'

const delay = (i: number) => ({ '--i': i }) as CSSProperties

export default function Contact() {
  return (
    <section className="hero contact">
      <div>
        <p className="cs-kicker fade">
          Contact · It’s <SydneyTime /> in Sydney
        </p>
        <h1 className="h0">
          <span className="line">
            <span style={delay(0)}>Say hello.</span>
          </span>
          <span className="line">
            <span className="dim" style={delay(1)}>
              Email is fastest.
            </span>
          </span>
        </h1>
      </div>
      <div className="hero-side">
        <p className="lead fade" style={delay(2)}>
          I’m open to product design roles in Sydney or remote.
        </p>
        <a className="contact-mail fade" style={delay(3)} href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <ul className="contact-links fade" style={delay(4)}>
          {[{ label: 'Résumé', href: site.resumeUrl }, ...site.socials].map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer">
                <span>{s.label}</span>
                <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
        <Todo title="Contact details" items={site.placeholders.map((p) => `Replace the placeholder ${p} in src/data/site.ts`)} />
      </div>
    </section>
  )
}
