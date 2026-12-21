import { useState } from 'react'
import { flushSync } from 'react-dom'
import GuidePage from './GuidePage.jsx'
import './PrintableGroceryList.css'
import { CATEGORIES, ITEM_COUNT, printSheet } from './lib/groceryList.js'

const WASTE_SOURCE =
  'https://www.qld.gov.au/environment/waste-reduction-recycling/reduction/reduce-food-waste/facts'

// What a printer gets. Hidden on screen; the print rules in PrintableGroceryList.css show it.
function PrintSheet({ sections }) {
  return (
    <div className="glist-print">
      <p className="glist-print-head">
        <strong>Shopping list</strong>
        <span>Week of ____________</span>
        <span>Budget $________</span>
      </p>
      <div className="glist-print-cols">
        {sections.map(({ name, items, blanks }) => (
          <div key={name} className="glist-print-group">
            <p className="glist-print-name">{name}</p>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
              {Array.from({ length: blanks }, (_, i) => (
                <li key={`blank-${i}`} className="glist-print-blank" />
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="glist-print-foot">Free printable list from reasiai.com</p>
    </div>
  )
}

function Actions({ count, onPrintTicked, onPrintBlank, onClear }) {
  return (
    <div className="glist-actions">
      <button
        type="button"
        className="planner-cta glist-button"
        disabled={count === 0}
        onClick={onPrintTicked}
      >
        Print my list ({count})
      </button>
      <button type="button" className="glist-button glist-button--plain" onClick={onPrintBlank}>
        Print the blank list
      </button>
      {count > 0 && (
        <button type="button" className="glist-button glist-button--plain" onClick={onClear}>
          Clear ticks
        </button>
      )}
    </div>
  )
}

function GroceryList() {
  const [ticked, setTicked] = useState([])
  // Which list the last button asked for. Until then, printing from the browser menu gives the
  // ticked items, or the blank list if nothing is ticked.
  const [mode, setMode] = useState(null)
  const sections = printSheet(mode ?? (ticked.length ? 'ticked' : 'blank'), ticked)

  const toggle = (item) => {
    setTicked(ticked.includes(item) ? ticked.filter((t) => t !== item) : [...ticked, item])
    setMode(null)
  }

  // flushSync puts the chosen list on the page before the print window copies it.
  const printAs = (next) => {
    flushSync(() => setMode(next))
    window.print()
  }

  const actions = (
    <Actions
      count={ticked.length}
      onPrintTicked={() => printAs('ticked')}
      onPrintBlank={() => printAs('blank')}
      onClear={() => {
        setTicked([])
        setMode(null)
      }}
    />
  )

  return (
    <>
      <section id="list" className="glist">
        <h2>Tick what you need</h2>
        <p>
          Your ticks stay on this page only. They aren&apos;t saved, so print before you close or
          reload it.
        </p>
        {actions}
        <div className="glist-groups">
          {CATEGORIES.map(({ name, items }) => (
            <fieldset key={name} className="glist-group">
              <legend>{name}</legend>
              {items.map((item) => (
                <label key={item}>
                  <input
                    type="checkbox"
                    checked={ticked.includes(item)}
                    onChange={() => toggle(item)}
                  />
                  {item}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        {actions}
      </section>
      <PrintSheet sections={sections} />
    </>
  )
}

export default function PrintableGroceryList() {
  return (
    <GuidePage
      path="/printable-grocery-list"
      title="Free printable grocery list"
      endTitle="Want the list made from your dinners and your budget?"
    >
      <p className="legal-summary">
        This free grocery list has {ITEM_COUNT} common grocery items in {CATEGORIES.length}{' '}
        supermarket sections, from fruit and veg through to household and personal care. Tick what you need and print only those items, or print the
        whole list with empty boxes and fill it in by hand.
      </p>
      <p className="planner-fine">
        No sign-up. To keep a PDF instead of paper, choose Save as PDF where your browser asks
        which printer to use.
      </p>

      <section>
        <h2>How to use it</h2>
        <ol className="planner-tips">
          <li>
            <strong>Tick the items you need</strong> in the list below. The sections follow the
            order most shoppers walk the store, so you won&apos;t double back.
          </li>
          <li>
            <strong>Press Print my list</strong> to print just the ticked items. There&apos;s space
            at the end for anything that isn&apos;t on the list.
          </li>
          <li>
            <strong>Or press Print the blank list</strong> to print every item with an empty box,
            plus a few blank lines under each section for extras. Stick it on the fridge and tick
            things off as they run out during the week.
          </li>
        </ol>
      </section>

      <GroceryList />

      <section>
        <h2>How to write a list that keeps you on budget</h2>
        <p>
          A list only saves money if it matches what you&apos;ll actually eat. Food that goes in
          the bin is money spent for nothing. The{' '}
          <a href={WASTE_SOURCE}>Queensland Government says</a> Australian households waste 2.5
          million tonnes of food a year, and spend between $2,000 and $2,500 a year each on food
          that ends up wasted (checked 15 December 2026).
        </p>
        <ul className="planner-tips">
          <li>
            <strong>Check the fridge, freezer and cupboard first.</strong> Use up what&apos;s
            already there before you buy more. Rice, pasta and tins are the easiest to buy twice.
          </li>
          <li>
            <strong>Plan dinners before you write anything.</strong> Dinners are most of the shop.
            Pick them, then list what each one needs. Our{' '}
            <a href="/meal-planner-with-grocery-list">meal planner with grocery list</a> lets you
            pick dinners and makes the list for you, or write them on our{' '}
            <a href="/printable-meal-planner">printable meal planner</a>.
          </li>
          <li>
            <strong>Write amounts, not just names.</strong> &ldquo;2 onions&rdquo; stops you
            grabbing a whole bag you won&apos;t use.
          </li>
          <li>
            <strong>Sort it by aisle.</strong> Every extra lap of the store is another chance to
            pick up something that wasn&apos;t on the list.
          </li>
          <li>
            <strong>Set a number before you go.</strong> If you don&apos;t know what a normal week
            should cost, the <a href="/weekly-grocery-budget">weekly grocery budget guide</a> shows
            how to work out your own.
          </li>
          <li>
            <strong>Plan one leftovers night.</strong> It uses up what&apos;s open in the fridge and
            means one less dinner to buy for.
          </li>
        </ul>
      </section>

      <section id="monthly">
        <h2>Monthly grocery list: what to buy once a month</h2>
        <p>
          Some things keep for weeks, so you can buy them once a month and shop only for fresh food
          in between. Check the best-before date on anything you stock up on.
        </p>
        <ul className="planner-tips">
          <li>
            <strong>Pantry:</strong> rice, pasta, rolled oats, flour, tinned tomatoes, tinned
            beans and lentils, tuna, oil, stock, herbs and spices, peanut butter.
          </li>
          <li>
            <strong>Freezer:</strong> frozen vegetables, frozen berries, and bread you freeze and
            toast from frozen.
          </li>
          <li>
            <strong>Household:</strong> toilet paper, paper towel, laundry liquid, dishwashing
            liquid, dishwasher tablets, bin bags, cling wrap and baking paper.
          </li>
          <li>
            <strong>Personal care:</strong> shampoo, conditioner, body wash, toothpaste and
            deodorant.
          </li>
        </ul>
        <p>
          A big monthly shop makes those weeks cost more than the others. Our{' '}
          <a href="/weekly-grocery-budget#cleaning">budget guide</a> suggests putting a few dollars
          aside each week for it. Bigger packs of things that keep are often cheaper per kg or per
          item, so check them with the <a href="/unit-price-calculator">unit price calculator</a>.
        </p>
        <p>
          Everything else, like fruit, veg, meat, milk and bread, goes on the weekly list. Print the{' '}
          <a href="#list">blank list</a> and tick off what you need each week.
        </p>
      </section>

      <section className="planner-questions">
        <h2>Common questions</h2>
        <h3>What should be on a basic grocery list?</h3>
        <p>
          Start with what you&apos;ll eat this week: the ingredients for your dinners, then
          breakfasts, lunches and snacks. Add what&apos;s run out at home, like milk, bread, eggs
          and toilet paper. The list above covers the common items in each section, with blank
          lines for anything else.
        </p>
        <h3>Is it really free?</h3>
        <p>Yes. There&apos;s no sign-up and no email needed to print it.</p>
        <h3>Will it fit on one page?</h3>
        <p>
          It&apos;s laid out in three columns to fit one A4 page. If your printer adds a second
          page, turn the scale down a little in the print settings.
        </p>
        <h3>Can I save my ticks for next week?</h3>
        <p>
          No. Nothing you tick is stored. Print the blank list once and photocopy it, or save it
          as a PDF and print a fresh one each week.
        </p>
        <h3>Can I make a list from my own meal plan?</h3>
        <p>
          Yes. The free <a href="/meal-planner-with-grocery-list">meal planner</a> adds up the
          ingredients for the dinners you pick. Reasi, our iPhone app, will go further: it plans
          a week of dinners to your weekly budget and turns them into one shopping list matched to
          Coles products. It isn&apos;t out yet and starts with four Coles stores in Sydney. Reasi
          is independent and not affiliated with Coles.
        </p>
      </section>
    </GuidePage>
  )
}
