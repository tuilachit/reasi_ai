import './LegalPage.css'

export default function NotFound() {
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
        <p className="legal-kicker">404</p>
        <h1>Page not found</h1>
        <p className="legal-summary">
          That address doesn&apos;t exist. Head back to the <a href="/">Reasi homepage</a>, or get
          help on the <a href="/support">support page</a>.
        </p>
      </main>
    </div>
  )
}
