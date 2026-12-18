import './LegalPage.css'
import './ColesMealPlanner.css'
import SignupForm from './SignupForm.jsx'
import { findGuide, formatDate, GUIDES } from './lib/guides.js'
import { FOUNDER } from './lib/team.js'

// The header, waitlist ending and footer shared by every guide page.
export default function GuidePage({ path, title, endTitle, children }) {
  const guide = findGuide(path)
  const lastUpdated = formatDate(guide.updated)
  return (
    <div className="legal-page planner">
      <header className="legal-header">
        <a className="legal-brand" href="/" aria-label="Reasi home">
          <img src="/logos/Logo.webp" alt="Reasi" />
        </a>
        <a className="planner-cta planner-cta--small" href="#waitlist">
          Join waitlist
        </a>
      </header>

      <main className="planner-main">
        <h1>{title}</h1>
        {children}
        <section>
          <h2>More free guides</h2>
          <ul className="planner-tips">
            {GUIDES.filter((guide) => guide.path !== path).map((guide) => (
              <li key={guide.path}>
                <a href={guide.path}>{guide.name}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="planner-end" id="waitlist">
          <h2>{endTitle}</h2>
          <p>
            Reasi plans the week&apos;s dinners to your budget and puts them on one grocery list. The
            iPhone app isn&apos;t out yet, and it starts with four Coles stores in Sydney. Join the
            waitlist here.
          </p>
          <SignupForm />
          <p className="planner-fine">
            Written by <a href={FOUNDER.page}>{FOUNDER.name}</a>, {FOUNDER.role} of Reasi.
            Last updated {lastUpdated}.
          </p>
        </section>
      </main>

      <footer className="legal-footer">
        <span>Reasi AI, Australia</span>
        <nav aria-label="Footer">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/support">Support</a>
        </nav>
      </footer>
    </div>
  )
}
