import GuidePage from './GuidePage.jsx'
import './GroceryBudget.css'
import PointsCalculator from './PointsCalculator.jsx'
import { COLES_STEPS, flybuysValue, formatDollars, formatNumber } from './lib/points.js'

const COLES_RELEASE =
  'https://www.colesgroup.com.au/FormBuilder/_Resource/_module/2vcrTL60Bk6soyq7yornjg/150726_Media-Release-Coles-helps-customers-take-$100-off-their-in-store-shop.pdf'
const BUNNINGS_RELEASE =
  'https://media.bunnings.com.au/api/public/content/44dc9d2b688e41bfb7801ac1979073ea'

const fields = [{ name: 'points', label: 'Your Flybuys points', start: '8000' }]

function explain({ points }) {
  const result = flybuysValue(points)
  if (!result) return null
  const { value, spend, oneShop, toFirst } = result
  const earn = `At 1 point per $1, that balance takes ${formatDollars(spend)} of shopping to earn.`
  return {
    headline: `Worth ${formatDollars(value)}`,
    detail: oneShop
      ? `The most you can take off one Coles shop with it is ${formatDollars(oneShop)}. ${earn}`
      : `You need ${formatNumber(toFirst)} more before you can use points at a Coles checkout. ${earn}`,
  }
}

// Balances people often ask about, for the points-to-dollars table.
const TABLE_POINTS = [2000, 5000, 8000, 10000, 20000, 50000, 100000]

const stepGroups = [
  { title: 'Up to $30 off', steps: COLES_STEPS.slice(0, 3) },
  { title: '$50 off and over', steps: COLES_STEPS.slice(3) },
]

export default function FlybuysPoints() {
  return (
    <GuidePage
      path="/flybuys-points-value"
      title="How much are Flybuys points worth?"
      endTitle="Planning the shop before you scan the card?"
    >
      <p className="legal-summary">
        2,000 Flybuys points are worth $10 off an in-store shop at Coles. That&apos;s half a cent a
        point, and 2,000 is the fewest you can use at the checkout.
      </p>
      <p className="planner-fine">
        The rate comes from <a href={COLES_RELEASE}>Coles&apos; July 2026 announcement</a>. We
        checked every source on this page on 14 December 2026. Reasi is independent and not
        affiliated with Flybuys, Coles or any other brand named here.
      </p>

      <section id="calculator">
        <h2>Work out your balance</h2>
        <p>Type in the points showing in your Flybuys account.</p>
        <PointsCalculator
          fields={fields}
          explain={explain}
          hint="Enter your points as a whole number, like 8000."
        />
        <p className="planner-fine">
          The shopping figure leaves out bonus offers. What you can take off also depends on how
          much you&apos;re spending that day.
        </p>
      </section>

      <section id="table">
        <h2>Flybuys points to dollars</h2>
        <p>
          Every 2,000 points is worth $10, so divide your points by 200 to get dollars. What you can
          take off one Coles shop is less when your balance sits between two steps.
        </p>
        <table className="grocery-table">
          <caption>What a Flybuys balance is worth at Coles</caption>
          <thead>
            <tr>
              <th scope="col">Points</th>
              <th scope="col">Worth</th>
              <th scope="col">Most off one Coles shop</th>
              <th scope="col">Shopping to earn them</th>
            </tr>
          </thead>
          <tbody>
            {TABLE_POINTS.map((points) => {
              const { value, oneShop, spend } = flybuysValue(points)
              return (
                <tr key={points}>
                  <th scope="row">{formatNumber(points)}</th>
                  <td>{formatDollars(value)}</td>
                  <td>{formatDollars(oneShop)}</td>
                  <td>{formatDollars(spend)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="planner-fine">
          Shopping is at 1 point per $1 with no bonus offers. You can only redeem once a day, so a
          big balance takes several shops to use.
        </p>
      </section>

      <section>
        <h2>Why 8,000 points won&apos;t take $40 off</h2>
        <p>
          Coles has fixed steps, and there isn&apos;t one for $40. With 8,000 points, the biggest
          step you can reach is $30. You keep the other 2,000 points for another day.
        </p>
        <div className="planner-list">
          {stepGroups.map(({ title, steps }) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {steps.map(({ points, off }) => (
                  <li key={points}>
                    <span>{formatNumber(points)} points</span>
                    <span>{formatDollars(off)} off</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p>
          Every step pays the same half a cent a point, so saving up for $100 doesn&apos;t get you a
          better rate. Older guides may say $10 a shop is the limit. Coles{' '}
          <a href={COLES_RELEASE}>added the bigger steps on 15 July 2026</a>.
        </p>
      </section>

      <section>
        <h2>The rules at a Coles checkout</h2>
        <p>These are in the fine print of the same Coles announcement:</p>
        <ul className="planner-tips">
          <li>
            <strong>In store only.</strong> You can&apos;t use this option for an online order.
          </li>
          <li>
            <strong>Spend at least $10.</strong> That&apos;s counted after savings and discounts.
          </li>
          <li>
            <strong>Once a day.</strong> Each Flybuys account gets one redemption a day, up to $100.
          </li>
          <li>
            <strong>Not on everything.</strong> Gift cards and tobacco are left out.
          </li>
          <li>
            <strong>You still earn on the full shop.</strong> New points are worked out on your
            eligible spend before the money comes off.
          </li>
        </ul>
        <p className="planner-fine">
          No prompt at the checkout? Look for the &ldquo;pay with points&rdquo; setting in your
          Flybuys account.
        </p>
      </section>

      <section>
        <h2>How much shopping earns $10?</h2>
        <p>
          $2,000, if you never use a bonus offer. Coles gives{' '}
          <a href={COLES_RELEASE}>1 point for every dollar</a>, so the standard return is 50 cents
          on a $100 shop. Delivery fees, tobacco, selected gift cards and orders through apps like
          Uber Eats don&apos;t count.
        </p>
        <p>
          Bonus offers are what change that. You need to activate your personal offers in the Coles
          or Flybuys app before you shop. To see what one is worth, divide the bonus points by 200.
          A 1,000-point bonus is worth $5. If you have to buy $20 of things you didn&apos;t need to
          get it, you&apos;re behind.
        </p>
      </section>

      <section className="planner-questions">
        <h2>Other ways to use Flybuys points</h2>
        <h3>Are they worth more at Bunnings?</h3>
        <p>
          No, it&apos;s the same $10 for 2,000 points. The difference is the limit. You can take{' '}
          <a href={BUNNINGS_RELEASE}>up to $200 off one in-store purchase</a>, though you need a code
          from the Flybuys app to go over $100.
        </p>
        <h3>What about Velocity Points?</h3>
        <p>
          <a href="https://www.velocityfrequentflyer.com/partners-offers/shop-wine-dine/flybuys">
            1,000 Flybuys points become 500 Velocity Points
          </a>
          . You can move as few as 1,000, which is half the Coles minimum, but you can&apos;t move
          them back. What they&apos;re worth after that depends on the flight or reward you choose.
        </p>
        <h3>Do Flybuys points expire?</h3>
        <p>
          They can.{' '}
          <a href="https://www.finder.com.au/frequent-flyer/flybuys">
            Finder&apos;s Flybuys guide
          </a>{' '}
          says you lose them after 12 months in a row without earning or using any. One ordinary
          shop with your card scanned is enough to keep them going. Check the Flybuys terms if your
          account has been quiet.
        </p>
        <h3>How much are 5,000 Flybuys points worth?</h3>
        <p>
          $25 in value. At a Coles checkout the nearest step is 4,000 points for $20 off, so you keep
          the other 1,000 points for later.
        </p>
        <h3>How much are 10,000 Flybuys points worth?</h3>
        <p>$50, and 10,000 is one of the Coles steps, so you can take the whole $50 off one shop.</p>
        <h3>Can I swap them for cash?</h3>
        <p>
          No. Coles says Flybuys points have no cash value, so the dollar figures here only mean
          money off a purchase.
        </p>
      </section>
    </GuidePage>
  )
}
