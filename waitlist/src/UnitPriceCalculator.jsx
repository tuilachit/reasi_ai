import { useState } from 'react'
import GuidePage from './GuidePage.jsx'
import './UnitPriceCalculator.css'
import { compareItems, money, UNITS } from './lib/unitPrice.js'

const ACCC_CONSUMERS = 'https://www.accc.gov.au/consumers/pricing/unit-prices-for-groceries'
const ACCC_CODE = 'https://www.accc.gov.au/business/industry-codes/unit-pricing-code'

// Made-up example packs, so the calculator shows a result before anything is typed.
const START = [
  { price: '3.00', size: '500', unit: 'g' },
  { price: '5.00', size: '1', unit: 'kg' },
  { price: '', size: '', unit: 'g' },
]

function Calculator() {
  const [items, setItems] = useState(START)
  const result = compareItems(items)

  const change = (index, key, value) =>
    setItems(items.map((item, i) => (i === index ? { ...item, [key]: value } : item)))

  return (
    <div className="planner-calc unit-calc">
      <div className="unit-items">
        {items.map((item, i) => {
          const name = String.fromCharCode(65 + i)
          const unit = result.results[i].unit
          const best = result.cheapest.includes(name)
          return (
            <fieldset key={name} className={best ? 'unit-item unit-item--best' : 'unit-item'}>
              <legend>
                Item {name}
                {best && <span className="unit-badge">Best value</span>}
              </legend>
              <div className="unit-inputs">
                <label>
                  <span>Price</span>
                  <div>
                    $
                    <input
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="0.00"
                      value={item.price}
                      onChange={(e) => change(i, 'price', e.target.value)}
                    />
                  </div>
                </label>
                <label>
                  <span>Size</span>
                  <div>
                    <input
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="500"
                      value={item.size}
                      onChange={(e) => change(i, 'size', e.target.value)}
                    />
                  </div>
                </label>
                <label>
                  <span>Unit</span>
                  <div>
                    <select value={item.unit} onChange={(e) => change(i, 'unit', e.target.value)}>
                      {Object.keys(UNITS).map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>
              </div>
              <p className="unit-line">
                {unit
                  ? unit.shown.map(({ label, value }) => `${money(value)} ${label}`).join(' · ')
                  : 'Add a price and size'}
              </p>
            </fieldset>
          )
        })}
      </div>
      <output className="planner-result" aria-live="polite">
        {result.status === 'ok' ? (
          <>
            <strong>
              {result.cheapest.join(' and ')} {result.cheapest.length > 1 ? 'are' : 'is'} better value
            </strong>
            <span>{result.message}</span>
          </>
        ) : (
          <span>{result.message}</span>
        )}
      </output>
    </div>
  )
}

export default function UnitPriceCalculator() {
  return (
    <GuidePage
      path="/unit-price-calculator"
      title="Unit price calculator"
      endTitle="Want the whole week's shop worked out for you?"
    >
      <p className="legal-summary">
        Type in the price and size of two or three packs and see which is better value per 100 g,
        per kg, per litre or per item. It works for anything you can weigh, pour or count.
      </p>
      <p className="planner-fine">
        Free, with no sign-up. The first two packs are made-up examples: swap in the prices from
        the shelf or the website.
      </p>

      <section id="calculator">
        <h2>Compare packs</h2>
        <p>Use the same kind of unit for every pack: all by weight, all by volume or all by count.</p>
        <Calculator />
        <p className="planner-fine">
          Prices are rounded to the cent, the way shelf tickets show them. Nothing you type is
          saved or sent anywhere.
        </p>
      </section>

      <section>
        <h2>What a unit price is</h2>
        <p>
          A unit price is what a product costs for a standard amount, like 100 g, 1 kg, 1 litre or
          one item. Two packs of different sizes are hard to compare by their price. Their unit
          prices tell you which costs less for the same amount.
        </p>
        <p>
          In Australia, the <a href={ACCC_CODE}>Unit Pricing Code</a> is a mandatory code under
          the Competition and Consumer Act. It says which shops must show unit prices, and how.
        </p>
      </section>

      <section>
        <h2>Who has to show them</h2>
        <ul className="planner-tips">
          <li>
            <strong>Big supermarkets.</strong> A store that sells the full range of groceries, from
            bread and milk to fruit, meat and packaged food, must show unit prices if it uses more
            than 1,000 square metres of floor space to sell groceries.
          </li>
          <li>
            <strong>Online grocery shops</strong> that sell that same full range.
          </li>
          <li>
            <strong>Smaller stores can choose.</strong> A corner shop or a store with a limited
            range doesn&apos;t have to, so you may need this calculator there.
          </li>
        </ul>
        <p>
          The ACCC says unit prices must <a href={ACCC_CONSUMERS}>stand out, sit close to the
          selling price, be easy to read and be accurate</a>. They also have to appear in ads, not
          just on the shelf.
        </p>
      </section>

      <section>
        <h2>When the shelf ticket won&apos;t help</h2>
        <ul className="planner-tips">
          <li>
            <strong>Different units.</strong> The code lets fruit, veg and meat be priced per item
            or per kg. If one tray of chicken shows per kg and the other per item, put both in the
            calculator by weight.
          </li>
          <li>
            <strong>Bundles and &ldquo;all for $5&rdquo; deals.</strong> Different items sold
            together for one price, or a range of items at the same price, don&apos;t need a unit
            price.
          </li>
          <li>
            <strong>Markdowns.</strong> Food reduced near its use-by date, and damaged or
            discontinued stock, can skip the unit price. Check the size on the pack and work it
            out.
          </li>
          <li>
            <strong>Things that aren&apos;t groceries.</strong> Alcohol, hardware, stationery,
            toys and appliances are exempt.
          </li>
        </ul>
      </section>

      <section className="planner-questions">
        <h2>Common questions</h2>
        <h3>Is the bigger pack always cheaper?</h3>
        <p>
          No. The ACCC&apos;s own example shows a bigger price can still be the better deal per
          litre, and the reverse happens too, especially when the smaller pack is on special. The
          unit price is the only fair way to tell.
        </p>
        <h3>Is the cheapest unit price always the best buy?</h3>
        <p>
          Only if you&apos;ll use it all. A 2 kg bag that&apos;s cheaper per kg costs you more if
          half of it goes in the bin. Buy the size you&apos;ll finish before it goes off.
        </p>
        <h3>Why does it show per 100 g and per kg?</h3>
        <p>
          Shelf tickets use both, depending on the product. Showing both means you can match
          whichever one the ticket uses.
        </p>
        <h3>What if the shelf ticket looks wrong?</h3>
        <p>
          Tell the store first. If they don&apos;t fix it, anyone can{' '}
          <a href={ACCC_CONSUMERS}>report a unit pricing problem to the ACCC</a>.
        </p>
        <h3>Can Reasi do this for my whole list?</h3>
        <p>
          Reasi, our iPhone app, plans a week of dinners to your budget and builds one shopping
          list with pack sizes and estimated prices at your Coles store. It isn&apos;t out yet and
          starts with four Coles stores in Sydney. Reasi is independent and not affiliated with
          Coles or the ACCC.
        </p>
      </section>
    </GuidePage>
  )
}
