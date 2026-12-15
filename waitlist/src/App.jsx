import { useEffect, useRef, useState } from 'react'
import './App.css'
import ColesMealPlanner from './ColesMealPlanner.jsx'
import FlybuysPoints from './FlybuysPoints.jsx'
import GroceryBudget from './GroceryBudget.jsx'
import MealPlannerList from './MealPlannerList.jsx'
import LegalPage from './LegalPage.jsx'
import NotFound from './NotFound.jsx'
import PrintableGroceryList from './PrintableGroceryList.jsx'
import UnitPriceCalculator from './UnitPriceCalculator.jsx'
import { GUIDES } from './lib/guides.js'
import { normalisePath } from './lib/routes.js'
import { supabase } from './lib/supabaseClient.js'
import { formatWaitlistCount, validateWaitlistSignup } from './lib/waitlist.js'

const MSG_SUPABASE_MISSING =
  'Supabase client is not configured. Please check your environment variables.'
const MSG_ALREADY_ON_LIST = "Looks like you're already on the list!"
const MSG_SUBMIT_FAILED =
  'Something went wrong submitting the form. Please try again in a moment.'

const lifecycleStages = [
  {
    key: 'plan',
    label: 'Plan',
    title: 'A week of meals, already decided.',
    body: 'Reasi builds meals around your budget, how many you cook for, and what you like to eat.',
    meta: 'Example week: $68.40',
    items: ['Thai Green Curry', 'Salmon with Greens', 'Shakshuka'],
  },
  {
    key: 'swap',
    label: 'Swap',
    title: 'Swap anything that doesn\'t suit you.',
    body: 'Not keen on a product? Swap it for another one at your store, add your own items, or snap a photo of a handwritten list.',
    meta: 'Your list, your call',
    items: ['Swap a product', 'Add your own items', 'Snap a handwritten list'],
  },
  {
    key: 'list',
    label: 'List',
    title: 'One list with no duplicate thinking.',
    body: 'The week\'s ingredients go on one list, matched to Coles products with pack sizes and estimated prices.',
    meta: 'Example list: 18 items',
    items: ['Protein', 'Produce', 'Pantry'],
  },
  {
    key: 'shop',
    label: 'Shop',
    title: 'One list, in the order you walk the shop.',
    body: 'Tick items off as they go in the trolley and watch the estimated total update. Reasi doesn\'t place the order: you shop as usual.',
    meta: 'Aisle order',
    items: ['Tick off items', 'Watch the total', 'Finish the shop'],
  },
  {
    key: 'spend',
    label: 'Spend',
    title: 'See where the money went.',
    body: 'Finish a shop and Reasi keeps the total: this week against your budget, spending by category, and how many weeks you stayed on target.',
    meta: 'Week vs budget',
    items: ['Total vs budget', 'Spend by category', 'Weeks on target'],
  },
]

const featureRows = [
  {
    title: 'Adapts to your real life',
    body: 'Your budget, how many you cook for, and what you like to eat shape every plan.',
  },
  {
    title: 'Keeps you in control',
    body: 'Set the budget, swap any product, add your own items, and change the list before you shop.',
  },
  {
    title: 'Shows where it went',
    body: 'After each shop, see the total against your budget, where the money went by category, and one practical change for your next shop.',
  },
]

const proofStats = [
  ['1 budget', 'set by you, every week'],
  ['1 list', 'in the order you walk the shop'],
  ['4 stores', 'Coles in Sydney to start'],
]

const appScreens = [
  {
    label: 'Plan',
    alt: 'Reasi meal plan screen',
    image: '/reasi-app/meal-plan.png',
    scroll: true,
  },
  {
    label: 'List',
    alt: 'Reasi shopping list screen',
    image: '/reasi-app/shopping-list.png',
    scroll: true,
  },
  {
    label: 'Shop',
    alt: 'Reasi shopping mode screen',
    image: '/reasi-app/shopping-mode.png',
  },
  {
    label: 'Route',
    alt: 'Reasi in-store route screen',
    image: '/reasi-app/in-store-route.png',
  },
]

function focusEmail(ref) {
  ref.current?.focus()
  ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

function NativePhone({ screen, compact = false }) {
  return (
    <div className={`native-phone ${compact ? 'native-phone--compact' : ''}`}>
      <div className="native-phone__shell">
        <div className="native-phone__bezel" />
        <img
          className={`native-screen-shot ${screen.scroll ? 'native-screen-shot--scroll' : ''}`}
          src={screen.image}
          alt={screen.alt}
          loading="lazy"
        />
      </div>
    </div>
  )
}

function MarketingApp() {
  const wlEmailRef = useRef(null)
  const [activeStage, setActiveStage] = useState(lifecycleStages[0].key)
  const [rowCount, setRowCount] = useState(null)
  const [extraAfterSuccess, setExtraAfterSuccess] = useState(0)
  const [wlEmail, setWlEmail] = useState('')
  const [wlSupermarket, setWlSupermarket] = useState('')
  const [wlSuburb, setWlSuburb] = useState('')
  const [wlSuccess, setWlSuccess] = useState(false)
  const [wlError, setWlError] = useState('')
  const [wlSubmitting, setWlSubmitting] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function loadCount() {
      if (!supabase) {
        return
      }

      const { data, error } = await supabase.rpc('get_waitlist_signup_count')

      if (cancelled) {
        return
      }

      if (error) {
        console.warn('Waitlist count query failed:', error.message)
        return
      }

      const n = typeof data === 'string' ? parseInt(data, 10) : data
      if (Number.isFinite(n)) setRowCount(n)
    }

    loadCount()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    if (nodes.length === 0) {
      return
    }

    const thresholds = Array.from({ length: 21 }, (_, i) => i * 0.05)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          const el = entry.target
          const want = parseFloat(el.getAttribute('data-reveal-ratio') || '0.8')
          const rootH = entry.rootBounds?.height ?? window.innerHeight
          const tall = entry.boundingClientRect.height > rootH * 0.85
          const effective = tall ? Math.min(want, 0.2) : want

          if (entry.intersectionRatio >= effective) {
            el.classList.add('revealed')
            observer.unobserve(el)
          }
        })
      },
      { threshold: thresholds },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const countStrong = rowCount === null ? null : formatWaitlistCount(rowCount + extraAfterSuccess)
  const activeStageData =
    lifecycleStages.find((stage) => stage.key === activeStage) ?? lifecycleStages[0]

  async function insertWaitlistSignup(trimmedEmail, weeklySupermarket, weeklySuburb) {
    try {
      const { error: insertError } = await supabase.from('waitlist_signups').insert({
        email: trimmedEmail.toLowerCase(),
        weekly_supermarket: weeklySupermarket,
        weekly_suburb: weeklySuburb,
      })

      if (insertError) {
        if (insertError.code === '23505') {
          return { ok: false, reason: 'duplicate' }
        }
        throw insertError
      }

      return { ok: true }
    } catch (submitError) {
      console.error('Failed to add email to waitlist:', submitError)
      return { ok: false, reason: 'generic' }
    }
  }

  const onWlSubmit = async (e) => {
    e.preventDefault()

    const validation = validateWaitlistSignup({
      email: wlEmail,
      weeklySupermarket: wlSupermarket,
      weeklySuburb: wlSuburb,
    })

    if (!validation.ok) {
      setWlError(validation.error)
      return
    }

    setWlError('')
    if (!supabase) {
      setWlError(MSG_SUPABASE_MISSING)
      return
    }

    const { email, weeklySupermarket, weeklySuburb } = validation.value
    setWlSubmitting(true)
    const result = await insertWaitlistSignup(email, weeklySupermarket, weeklySuburb)
    setWlSubmitting(false)

    if (result.ok) {
      setWlSuccess(true)
      setWlEmail('')
      setWlSupermarket('')
      setWlSuburb('')
      setExtraAfterSuccess((n) => n + 1)
      return
    }

    setWlError(result.reason === 'duplicate' ? MSG_ALREADY_ON_LIST : MSG_SUBMIT_FAILED)
  }

  return (
    <>
      <nav className="nav-reveal">
        <a className="nav-logo" href="#" aria-label="Reasi home">
          <img src="/logos/Logo.webp" alt="Reasi" />
        </a>
        <div className="nav-links">
          <a href="#lifecycle">Product</a>
          <a href="#waitlist">Waitlist</a>
        </div>
        <div className="nav-right">
          <button type="button" className="nav-cta" onClick={() => focusEmail(wlEmailRef)}>
            Join waitlist
          </button>
        </div>
      </nav>

      <section className="hero">
        <img className="brand-watermark brand-watermark--hero" src="/logos/Logo.webp" alt="" aria-hidden="true" />
        <div className="hero-left">
          <p className="hero-eyebrow">Budget meal planner for Coles shoppers in Sydney</p>
          <h1>Budget dinners. One grocery list.</h1>
          <p className="hero-desc">
            Set a weekly grocery budget. Reasi plans the week&apos;s dinners to fit it, builds one
            grocery list with estimated prices, and shows what you spent. Starting with Coles shoppers
            in Sydney. The app isn&apos;t out yet: join the waitlist.
          </p>
          <p className="hero-desc-short">
            Set a budget. Get the week&apos;s dinners and one grocery list. Starting with Coles in
            Sydney. Not out yet: join the waitlist.
          </p>
          <p className="hero-try">
            Planning this week now?{' '}
            <a href="/meal-planner-with-grocery-list">Try the free meal planner with grocery list</a>
          </p>

          <div className="hero-actions">
            <button type="button" className="hero-btn" onClick={() => focusEmail(wlEmailRef)}>
              Join waitlist
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <a className="hero-secondary" href="#lifecycle">
              Product
            </a>
          </div>

          <div className="trust-strip" aria-label="Who Reasi is built for">
            <span>Busy families</span>
            <span>Meal preppers</span>
            <span>Budget-aware shoppers</span>
          </div>
        </div>

        <div className="hero-right hero-preview">
          <div className="canvas-topline">
            <span>Illustrative example</span>
            <strong>Not real results</strong>
          </div>
          <NativePhone screen={appScreens[2]} compact />
          <div className="preview-stack" aria-hidden="true">
            <div className="preview-card preview-card--plan">
              <span>Example week</span>
              <strong>$68.40</strong>
              <p>Example meals: Thai Green Curry, Salmon with Greens, Shakshuka</p>
            </div>
            <div className="preview-card preview-card--cart">
              <span>Example list</span>
              <strong>18 items</strong>
              <p>For illustration only, not real prices.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="app-motion-section" aria-label="Native mobile app preview">
        <div className="motion-copy reveal" data-reveal-ratio="0.45">
          <p>Native app preview</p>
          <h2>It feels like an app, not another grocery spreadsheet.</h2>
        </div>
        <div className="motion-stage reveal" data-reveal-ratio="0.4">
          <div className="motion-track" aria-hidden="true">
            {[...appScreens, ...appScreens].map((screen, index) => (
              <NativePhone key={`${screen.label}-${index}`} screen={screen} />
            ))}
          </div>
        </div>
      </section>

      <section className="lifecycle-section" id="lifecycle">
        <div className="lifecycle-motion" aria-hidden="true">
          <div className="lifecycle-motion__rail lifecycle-motion__rail--top">
            {[...appScreens, ...appScreens].map((screen, index) => (
              <NativePhone key={`life-top-${screen.label}-${index}`} screen={screen} />
            ))}
          </div>
          <div className="lifecycle-motion__rail lifecycle-motion__rail--bottom">
            {[...appScreens].reverse().concat(appScreens).map((screen, index) => (
              <NativePhone key={`life-bottom-${screen.label}-${index}`} screen={screen} />
            ))}
          </div>
        </div>
        <div className="section-heading reveal" data-reveal-ratio="0.45">
          <p>Full grocery lifecycle</p>
          <h2>From budget to finished shop, in one app.</h2>
        </div>

        <div className="lifecycle-grid">
          <div className="stage-selector reveal" data-reveal-ratio="0.55">
            {lifecycleStages.map((stage) => (
              <button
                key={stage.key}
                type="button"
                className={`stage-pill ${stage.key === activeStage ? 'is-active' : ''}`}
                onClick={() => setActiveStage(stage.key)}
              >
                <span>{stage.label}</span>
                <small>{stage.title}</small>
              </button>
            ))}
          </div>

          <div className="stage-visual reveal" data-reveal-ratio="0.55">
            <div className="stage-card" key={activeStageData.key}>
              <span>{activeStageData.label}</span>
              <h3>{activeStageData.title}</h3>
              <p>{activeStageData.body}</p>
              <strong>{activeStageData.meta}</strong>
              <div className="stage-list">
                {activeStageData.items.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="how">
        <div className="feature-editorial">
          <div className="feature-heading reveal" data-reveal-ratio="0.5">
            <p>Built for real households</p>
            <h2>Not a template. A plan built around your budget and your household.</h2>
          </div>

          <div className="feature-signal reveal" aria-hidden="true" data-reveal-ratio="0.45">
            <span>Real</span>
            <span>Life</span>
            <div className="signal-wheel">
              <i>Budget</i>
              <i>Prices</i>
              <i>Diet</i>
              <i>List</i>
              <i>Store</i>
              <i>Family</i>
            </div>
          </div>
        </div>

        <div className="feature-rows">
          {featureRows.map((feature, index) => (
            <div
              key={feature.title}
              className="feature-row reveal"
              data-reveal-ratio="0.7"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="proof-section">
        <div className="proof-grid reveal" data-reveal-ratio="0.5">
          {proofStats.map(([value, label]) => (
            <div key={value} className="proof-stat">
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
          <blockquote>
            “The promise is simple: stop rebuilding the same grocery routine every week.”
          </blockquote>
        </div>
      </section>

      <section className="waitlist-bar reveal reveal--waitlist" id="waitlist" data-reveal-ratio="0.8">
        <img className="brand-watermark brand-watermark--waitlist" src="/logos/Logo.webp" alt="" aria-hidden="true" />
        <div className="final-copy">
          <p className="wl-count">
            {countStrong ? (
              <>
                Join <strong id="count-num">{countStrong}</strong> others on the waitlist.
              </>
            ) : (
              'Join the waitlist.'
            )}
          </p>
          <span>The Reasi app isn&apos;t out yet.</span>
        </div>
        <div
          id="wl-form-wrap"
          style={{
            display: wlSuccess ? 'none' : 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <form className="wl-form" onSubmit={onWlSubmit}>
            <div className="form-primary-row">
              <input
                ref={wlEmailRef}
                className="wl-email"
                type="email"
                name="email"
                placeholder="your@email.com"
                autoComplete="email"
                value={wlEmail}
                disabled={wlSubmitting}
                onChange={(e) => {
                  setWlEmail(e.target.value)
                  if (wlError) setWlError('')
                }}
              />
              <button type="submit" className="wl-btn" disabled={wlSubmitting}>
                Join now
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="shop-location-fields" aria-label="Weekly grocery shop location">
              <input
                className="shop-location-input"
                type="text"
                name="weekly_supermarket"
                placeholder="Supermarket"
                autoComplete="organization"
                value={wlSupermarket}
                disabled={wlSubmitting}
                onChange={(e) => {
                  setWlSupermarket(e.target.value)
                  if (wlError) setWlError('')
                }}
              />
              <input
                className="shop-location-input"
                type="text"
                name="weekly_suburb"
                placeholder="Suburb"
                autoComplete="address-level2"
                value={wlSuburb}
                disabled={wlSubmitting}
                onChange={(e) => {
                  setWlSuburb(e.target.value)
                  if (wlError) setWlError('')
                }}
              />
            </div>
          </form>
          {wlError && <p className="form-inline-error">{wlError}</p>}
        </div>
        <div className="wl-success" id="wl-success" style={{ display: wlSuccess ? 'flex' : 'none' }}>
          <div className="wls-check">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3>You&apos;re on the list.</h3>
          <p>Thanks for joining the Reasi waitlist.</p>
        </div>
        <p className="wl-fine">To be removed from the waitlist, email support@reasiai.com.</p>
      </section>

      <footer>
        <img className="footer-logo" src="/logos/Logo.webp" alt="Reasi" />
        <div className="footer-copy">
          <span>© 2025 Reasi AI · Australia</span>
          <span>Reasi is independent and not affiliated with Coles.</span>
        </div>
        <nav className="footer-legal" aria-label="Footer">
          {GUIDES.map(({ path, name }) => (
            <a key={path} href={path}>
              {name}
            </a>
          ))}
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/support">Support</a>
        </nav>
      </footer>
    </>
  )
}

export default function App({ path: pathname }) {
  const path = normalisePath(pathname)

  if (path === '/coles-meal-planner') {
    return <ColesMealPlanner />
  }

  if (path === '/meal-planner-with-grocery-list') {
    return <MealPlannerList />
  }

  if (path === '/weekly-grocery-budget') {
    return <GroceryBudget />
  }

  if (path === '/flybuys-points-value') {
    return <FlybuysPoints />
  }

  if (path === '/printable-grocery-list') {
    return <PrintableGroceryList />
  }

  if (path === '/unit-price-calculator') {
    return <UnitPriceCalculator />
  }

  if (path === '/privacy') {
    return <LegalPage document="privacy" />
  }

  if (path === '/terms') {
    return <LegalPage document="terms" />
  }

  if (path === '/support') {
    return <LegalPage document="support" />
  }

  return path === '/' ? <MarketingApp /> : <NotFound />
}
