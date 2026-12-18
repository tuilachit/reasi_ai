import './LegalPage.css'
import { GUIDES } from './lib/guides.js'
import { FOUNDER } from './lib/team.js'

const CONTACT_EMAIL = 'support@reasiai.com'

export default function AboutPage() {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <a className="legal-brand" href="/" aria-label="Reasi home">
          <img src="/logos/Logo.webp" alt="Reasi" />
        </a>
        <a className="legal-back" href="/">
          Back to Reasi
        </a>
      </header>

      <main className="legal-main">
        <p className="legal-kicker">Reasi</p>
        <h1>About Reasi</h1>
        <p className="legal-summary">
          Reasi is a meal planner and grocery list app for people who shop on a weekly budget. It is
          built in Sydney.
        </p>

        <div className="legal-rule" />
        <article className="legal-content">
          <section>
            <h2>What Reasi does</h2>
            <p>
              You set a weekly grocery budget. Reasi plans the week&apos;s dinners to fit it, puts every
              ingredient on one shopping list in the order you walk the shop, and shows what you spent
              when you finish. You shop as usual: Reasi doesn&apos;t place the order.
            </p>
            <p>
              The iPhone app isn&apos;t out yet. It starts with four Coles stores in Sydney, and you can{' '}
              <a href="/#waitlist">join the waitlist</a> to hear when it opens.
            </p>
          </section>

          <section>
            <h2>Who is behind it</h2>
            <p>
              Reasi is made by a small team in Sydney. {FOUNDER.name} is Reasi&apos;s {FOUNDER.role}{' '}
              and writes the free guides on this site.
            </p>
            {FOUNDER.links.length > 0 && (
              <ul>
                {FOUNDER.links.map((link) => (
                  <li key={link}>
                    <a href={link} rel="me">
                      {link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2>How the guides are written</h2>
            <p>
              Each guide links to the sources behind its figures and says when they were checked. The
              guides don&apos;t show live shelf prices, because those change from week to week, so check
              prices at your store before you rely on them. Every guide shows the date it was last
              updated.
            </p>
            <ul>
              {GUIDES.map(({ path, name }) => (
                <li key={path}>
                  <a href={path}>{name}</a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Independence</h2>
            <p>
              Reasi is independent and not affiliated with Coles, Flybuys or any other brand named on
              this site. Store and program names are used only to describe where the app and guides
              apply.
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with questions, corrections to
              a guide, or feedback. Help with the app is on the <a href="/support">support page</a>.
            </p>
          </section>
        </article>
      </main>

      <footer className="legal-footer">
        <span>Reasi AI, Australia</span>
        <nav aria-label="Footer">
          <a href="/">Home</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/support">Support</a>
        </nav>
      </footer>
    </div>
  )
}
