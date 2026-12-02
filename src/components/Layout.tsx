import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { SydneyTime } from './Clock'

const year = new Date().getFullYear()

export function Layout() {
  const { pathname } = useLocation()
  // A case study is still "Work".
  const work = pathname === '/' || pathname.startsWith('/work/') ? 'page' : undefined
  const contact = pathname === '/contact'

  return (
    <div className="site">
      <p className="site-label" aria-hidden>
        <svg viewBox="0 0 16 16" width={10} height={10}>
          <path d="M5 2v12M11 2v12M2 5h12M2 11h12" />
        </svg>
        {site.name} — Portfolio
      </p>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="bar">
        <Link to="/" className="bar-name" aria-label={`${site.name}, home`} viewTransition>
          harry<span>hoang</span>
        </Link>
        <nav className="bar-nav" aria-label="Pages">
          <Link to="/" aria-current={work} viewTransition>
            Work
          </Link>
          <NavLink to="/about" viewTransition>
            About
          </NavLink>
          <span className="bar-time">
            Sydney <SydneyTime />
          </span>
          <NavLink to="/contact" className="btn btn--sm" viewTransition>
            Contact
          </NavLink>
        </nav>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="foot">
        {!contact && (
          <section className="sec foot-cta">
            <span className="tag">Contact</span>
            <h2 className="h1">
              Open to product design roles, <span className="dim">in Sydney or remote.</span>
            </h2>
            <div className="btns">
              <a className="btn" href={`mailto:${site.email}`}>
                {site.email} <i aria-hidden>↗</i>
              </a>
              <a className="btn btn--line" href={site.resumeUrl} target="_blank" rel="noreferrer">
                Résumé <i aria-hidden>↗</i>
              </a>
            </div>
          </section>
        )}

        <div className="foot-cols">
          <div>
            <p className="cap">Contact</p>
            <a className="foot-mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p>
              {site.location} · <SydneyTime />
            </p>
          </div>
          <div>
            <p className="cap">Sitemap</p>
            <Link to="/" viewTransition>
              Work
            </Link>
            <Link to="/about" viewTransition>
              About
            </Link>
            <Link to="/contact" viewTransition>
              Contact
            </Link>
          </div>
          <div>
            <p className="cap">Elsewhere</p>
            <a href={site.resumeUrl} target="_blank" rel="noreferrer">
              Résumé ↗
            </a>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
          <div>
            <p className="cap">Now</p>
            <p>
              {site.experience[0].role}, {site.experience[0].company}
            </p>
            <p>Product design · Prototyping · Systems</p>
          </div>
        </div>

        <div className="foot-base">
          <p>
            © {year} {site.name} — {site.location}
          </p>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  )
}
