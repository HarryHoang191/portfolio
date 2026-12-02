import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="hero">
      <div>
        <p className="cs-kicker fade">404</p>
        <h1 className="h0">
          <span className="line">
            <span>This page isn’t here.</span>
          </span>
          <span className="line">
            <span className="dim">The work is.</span>
          </span>
        </h1>
      </div>
      <div className="hero-side">
        <p className="btns fade">
          <Link className="btn" to={{ pathname: '/', hash: '#work' }} viewTransition>
            Open the workspace <i aria-hidden>↗</i>
          </Link>
        </p>
      </div>
    </section>
  )
}
