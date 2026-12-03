import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/bits'
import { Files } from '../components/Files'
import { Flow } from '../components/Flow'
import { Jam } from '../components/Jam'
import { Workspace } from '../components/Workspace'
import { site } from '../data/site'

const delay = (i: number) => ({ '--i': i }) as CSSProperties

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1 className="h0">
          <span className="line">
            <span style={delay(0)}>I design and prototype</span>
          </span>
          <span className="line">
            <span style={delay(1)}>
              apps and dashboards, <span className="dim">end to end.</span>
            </span>
          </span>
        </h1>
        <div className="hero-side">
          <p className="lead fade" style={delay(3)}>
            Product designer in Sydney. Six products, every screen taken from the real design or build: two dashboards for coworking and hiring, and four phone apps for a gym, EV charging, a supplement shop and a pharmacy.
          </p>
          <div className="btns fade" style={delay(4)}>
            <a className="btn" href="#work">
              See the work <i aria-hidden>↘</i>
            </a>
            <Link className="btn btn--line" to="/about" viewTransition>
              About me <i aria-hidden>↗</i>
            </Link>
          </div>
        </div>
        <div className="hero-flow fade" style={delay(5)}>
          <Flow />
        </div>
      </section>

      <section id="work" className="work" aria-label="Work">
        <Workspace />
      </section>

      <section className="sec ways">
        <span className="tag">How I work</span>
        <Reveal className="sec-intro">
          <h2 className="h1 rv">
            From the first sketch <span className="dim">to the screen people use</span>
          </h2>
          <p className="lead rv" style={delay(1)}>
            {site.lead}
          </p>
        </Reveal>
        <Jam />
      </section>

      <Reveal as="section" className="sec">
        <span className="tag">Experience</span>
        <div className="sec-intro">
          <h2 className="h1 rv">
            Where I’ve <span className="dim">worked</span>
          </h2>
          <p className="lead rv" style={delay(1)}>
            Logistics software, HR and coworking platforms, a pharmacy chain, and now the member apps of a gym group.
          </p>
        </div>
        <ul className="cells">
          {site.experience.map((e, i) => (
            <li key={e.company} className={`rv${i === 0 ? ' is-now' : ''}`} style={delay(i + 1)}>
              <span className="num">A{i + 1}</span>
              <h3>{e.company}</h3>
              <span className="cap">{e.role}</span>
              <p>{e.period}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <section className="sec sec--files">
        <span className="tag">All files</span>
        <Reveal className="sec-intro">
          <h2 className="h1 rv">
            Every screen here <span className="dim">is real UI.</span>
          </h2>
          <p className="lead rv" style={delay(1)}>
            One file for each case study. The screens come from the design files, prototypes and builds, and the loops are recorded from the product UI. Nothing here is a mock-up.
          </p>
        </Reveal>
        <Reveal>
          <Files />
        </Reveal>
      </section>
    </>
  )
}
