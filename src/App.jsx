import { content } from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function SectionHeading({ title, eyebrow }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.5 10h10m-4-4 4 4-4 4" />
    </svg>
  )
}

function SparkleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" fill="none">
      <path d="M50 5c5.8 25.9 19.1 39.2 45 45-25.9 5.8-39.2 19.1-45 45C44.2 69.1 30.9 55.8 5 50 30.9 44.2 44.2 30.9 50 5Z" />
      <path d="M83 3c2.1 9.4 6.6 13.9 16 16-9.4 2.1-13.9 6.6-16 16-2.1-9.4-6.6-13.9-16-16 9.4-2.1 13.9-6.6 16-16Z" />
    </svg>
  )
}

function App() {
  const { header, hero, problem, solution, how, faq, promise, footer } = content

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#hero" aria-label={header.homeLabel}>
            <span className="brand-mark" aria-hidden="true">
              <SparkleIcon />
            </span>
            <span>{header.logo}</span>
          </a>
          <nav className="site-nav" aria-label={header.navigationLabel}>
            {header.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="button button-small" href="#waitlist">
            {header.cta}
            <ArrowIcon />
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-inner page-container">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                {hero.eyebrow}
              </p>
              <h1>{hero.title}</h1>
              <p className="hero-description">{hero.description}</p>
              <a className="button" href="#waitlist">
                {hero.cta}
                <ArrowIcon />
              </a>
              <p className="hero-note">{hero.note}</p>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-glow" />
              <div className="art-card art-card-back">
                <span className="art-card-line line-short" />
                <span className="art-card-line" />
                <span className="art-card-line line-medium" />
              </div>
              <div className="art-card art-card-front">
                <div className="art-card-top">
                  <span className="art-card-symbol">
                    <SparkleIcon />
                  </span>
                  <span className="art-card-dots" />
                </div>
                <span className="art-card-line line-short" />
                <span className="art-card-line" />
                <span className="art-card-line line-medium" />
                <span className="art-card-highlight" />
              </div>
              <span className="art-sparkle sparkle-one">
                <SparkleIcon />
              </span>
              <span className="art-sparkle sparkle-two">
                <SparkleIcon />
              </span>
            </div>
          </div>
          <div className="hero-bottom page-container" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </section>

        <section className="content-section problem-section" id="problem">
          <div className="page-container">
            <SectionHeading title={problem.title} eyebrow={problem.eyebrow} />
            <div className="card-grid problem-grid">
              {problem.cards.map((card) => (
                <article className="info-card problem-card" key={card.number}>
                  <span className="card-number">{card.number}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="card-underline" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section solution-section" id="solution">
          <div className="page-container">
            <SectionHeading title={solution.title} eyebrow={solution.eyebrow} />
            <div className="card-grid solution-grid">
              {solution.cards.map((card) => (
                <article className="info-card solution-card" key={card.number}>
                  <span className="card-number">{card.number}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section how-section" id="how">
          <div className="page-container">
            <SectionHeading title={how.title} eyebrow={how.eyebrow} />
            <ol className="steps-list">
              {how.steps.map((step, index) => (
                <li className="step-card" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  {index < how.steps.length - 1 && (
                    <span className="step-connector" aria-hidden="true" />
                  )}
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="content-section faq-section" id="faq">
          <div className="page-container">
            <SectionHeading title={faq.title} eyebrow={faq.eyebrow} />
            <div className="faq-list">
              {faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />

        <section className="content-section promise-section" id="promise">
          <div className="page-container">
            <SectionHeading title={promise.title} eyebrow={promise.eyebrow} />
            <div className="card-grid promise-grid">
              {promise.cards.map((card) => (
                <article className="promise-card" key={card.number}>
                  <span className="promise-check" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <path d="m4.5 10.5 3.6 3.6 7.4-8" />
                    </svg>
                  </span>
                  <div>
                    <span className="promise-number">{card.number}</span>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="footer-inner page-container">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              <SparkleIcon />
            </span>
            <p>{footer.tagline}</p>
          </div>
          <p className="footer-notice">{footer.notice}</p>
          <p className="copyright">{footer.copyright}</p>
        </div>
      </footer>
    </>
  )
}

export default App
