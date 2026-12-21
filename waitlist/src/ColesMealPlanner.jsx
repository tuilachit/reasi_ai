import { useState } from 'react'
import GuidePage from './GuidePage.jsx'
import './GroceryBudget.css'
import { dinnerBudget, PANTRY_BASICS, shoppingList, WEEK } from './lib/colesWeek.js'

const steps = [
  {
    title: 'Set your number',
    body: 'Choose what you want to spend on groceries each week, who you cook for and what you like to eat.',
    image: 'budget',
    alt: 'Reasi asking what you would like to spend each week, set to $150',
  },
  {
    title: 'Get dinners and one list',
    body: 'Reasi plans the week’s dinners to fit your budget, then turns them into one shopping list matched to Coles products. You can swap any product or add your own.',
    image: 'home',
    alt: 'Reasi home screen with $33.60 left of a $120 budget and tonight’s dinner',
  },
  {
    title: 'See what you spent',
    body: 'Tick things off as you shop. Reasi keeps the total and shows how each week compares with your budget.',
    image: 'spend',
    alt: 'Reasi spend screen showing a month of shops by category',
  },
]

const COLES_APP = 'https://apps.apple.com/au/app/coles/id529118855'

// What each app does. The Coles column only says what its App Store listing says.
const compareRows = [
  ['Starts from', 'Products, catalogue specials and recipes', 'Your weekly budget'],
  ['Weekly dinner plan', 'Not mentioned in its App Store listing', 'Plans the week’s dinners to fit the budget'],
  ['Shopping list', 'Shopping lists you make yourself', 'One list made from the dinners, matched to Coles products'],
  ['Ordering', 'Delivery and Click&Collect', 'No, you take the list to the store'],
  ['Prices', 'Coles’ own prices', 'Estimates, with the date they were last checked'],
  ['Available', 'Out now', 'Not out yet. iPhone, four Sydney stores first'],
]

const budgetFields = [
  { name: 'budget', label: 'Weekly grocery budget', prefix: '$' },
  { name: 'other', label: 'Breakfasts, lunches and everything else', prefix: '$' },
  { name: 'dinners', label: 'Dinners this week' },
  { name: 'people', label: 'People eating' },
]

const dollars = (n) => `$${n.toFixed(2)}`

function DinnerBudget() {
  const [values, setValues] = useState({ budget: '150', other: '60', dinners: '7', people: '2' })
  const result = dinnerBudget(values)

  return (
    <div className="planner-calc">
      <div className="planner-fields">
        {budgetFields.map(({ name, label, prefix }) => (
          <label key={name}>
            <span>{label}</span>
            <div>
              {prefix}
              <input
                type="number"
                inputMode="decimal"
                min={prefix ? 0 : 1}
                name={name}
                value={values[name]}
                onChange={(e) => setValues({ ...values, [name]: e.target.value })}
              />
            </div>
          </label>
        ))}
      </div>
      <output className="planner-result" aria-live="polite">
        {result ? (
          <>
            <strong>{dollars(result.perDinner)} a dinner</strong>
            <span>
              That&apos;s {dollars(result.perServe)} per person, from {dollars(result.total)} left for
              dinners.
            </span>
          </>
        ) : (
          <span>
            Fill in every box. The budget has to be more than you spend on everything else.
          </span>
        )}
      </output>
    </div>
  )
}

export default function ColesMealPlanner() {
  return (
    <GuidePage
      path="/coles-meal-planner"
      title="Coles meal planner for your weekly budget"
      endTitle="Want a week planned to your own budget?"
    >
      <p className="legal-summary">
        Reasi is an iPhone app that plans a week of dinners around what you want to spend at Coles,
        then gives you one shopping list. It&apos;s starting with four Coles stores in Sydney, and
        you can join the waitlist now.
      </p>
      <a className="planner-cta" href="#waitlist">
        Join the waitlist
      </a>
      <p className="planner-fine">
        Reasi is independent and not affiliated with Coles. The{' '}
        <a href="#budget">budget calculator</a> and <a href="#week">example week</a> below are free
        to use without the app.
      </p>

      <section>
        <h2>How Reasi plans your Coles shop</h2>
        <ol className="planner-steps">
          {steps.map(({ title, body, image, alt }) => (
            <li key={image}>
              <img
                src={`/coles-meal-planner/${image}.webp`}
                alt={alt}
                width="600"
                height="1304"
                loading="lazy"
              />
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <p className="planner-fine">The screens show sample data.</p>
      </section>

      <section id="coles-app">
        <h2>Coles app or Reasi: what each one does</h2>
        <p>
          The Coles app is for shopping at Coles. Reasi is for deciding what to cook on your
          budget, then making the list.
        </p>
        <table className="grocery-table words-table">
          <caption>The Coles app and Reasi compared</caption>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th scope="col">Coles app</th>
              <th scope="col">Reasi</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map(([feature, coles, reasi]) => (
              <tr key={feature}>
                <th scope="row">{feature}</th>
                <td>{coles}</td>
                <td>{reasi}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="planner-fine">
          The Coles column comes from the{' '}
          <a href={COLES_APP}>Coles app&apos;s App Store listing</a>, checked 21 December 2026.
          Reasi is independent and not affiliated with Coles.
        </p>
      </section>

      <section id="budget">
        <h2>How much can you spend on each dinner?</h2>
        <p>
          Start with the whole shop, not the recipes. Take out what you usually spend on breakfasts,
          lunches, snacks and household things. What&apos;s left is for dinners.
        </p>
        <DinnerBudget />
      </section>

      <section id="week">
        <h2>An example week of dinners for two</h2>
        <p>
          You cook five times and eat seven dinners. The chilli and the pasta each make two extra
          serves, and the chicken, rice and vegetables are used more than once so less goes to
          waste.
        </p>
        <ol className="planner-week">
          {WEEK.map(({ day, dinner, note }) => (
            <li key={day}>
              <span>{day}</span>
              <div>
                <h3>{dinner}</h3>
                <p>{note}</p>
              </div>
            </li>
          ))}
        </ol>
        <p>
          <strong>When you get home:</strong> freeze 300 g of the chicken for Saturday, and check
          the use-by dates on the rest of the meat. Keep leftovers in the fridge and eat them within
          two days.
        </p>
      </section>

      <section>
        <h2>The shopping list</h2>
        <p>
          Everything above, added up for two people. There are no prices here because shelf prices
          change from week to week. Check them in store or on the Coles site before you go.
        </p>
        <div className="planner-list">
          {shoppingList().map(({ section, items }) => (
            <div key={section}>
              <h3>{section}</h3>
              <ul>
                {items.map(({ name, amount }) => (
                  <li key={name}>
                    <span>{name}</span>
                    <span>{amount}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p>
          <strong>Check you have:</strong> {PANTRY_BASICS.join(', ')}.
        </p>
      </section>

      <section>
        <h2>Four ways to bring the total down</h2>
        <ul className="planner-tips">
          <li>
            <strong>Plan around the meat.</strong> Pick one or two packs and use each one twice, like
            the chicken in this week.
          </li>
          <li>
            <strong>Cook once, eat twice.</strong> Two big pots cover four nights here.
          </li>
          <li>
            <strong>Compare the unit price.</strong> The small price per 100 g on the shelf ticket
            shows whether the bigger pack is really cheaper.
          </li>
          <li>
            <strong>Check your cupboard first.</strong> Rice, pasta, cans and spices are the easiest
            things to buy twice.
          </li>
        </ul>
      </section>

      <section className="planner-questions">
        <h2>Common questions</h2>
        <h3>Does the Coles app have a meal planner?</h3>
        <p>
          Its <a href={COLES_APP}>App Store listing</a> doesn&apos;t mention one. It describes
          shopping lists, catalogue specials, Flybuys offers and thousands of recipes. See{' '}
          <a href="#coles-app">what each app does</a>.
        </p>
        <h3>Does Coles have its own meal plans?</h3>
        <p>
          Coles publishes free dinner plans with recipes, such as its{' '}
          <a href="https://www.coles.com.au/recipes-inspiration/tips/easy-5-day-meal-planner">
            easy 5-day meal planner
          </a>
          . They&apos;re a good place to start if you want ideas. Reasi starts from your budget
          instead.
        </p>
        <h3>Which Coles stores does Reasi work with?</h3>
        <p>Top Ryde, East Village, Rhodes and Surry Hills, all in Sydney, to begin with.</p>
        <h3>Are the prices live?</h3>
        <p>
          No. Prices in Reasi are estimates and can differ from the shelf. The app shows the date
          they were last checked.
        </p>
        <h3>Can Reasi order the groceries for me?</h3>
        <p>No. You take the list to the store and do the shop yourself.</p>
        <h3>How much does it cost?</h3>
        <p>The first version will be free, with no in-app purchases.</p>
        <h3>Does it work with Woolworths or ALDI?</h3>
        <p>Not yet. The budget calculator and example week on this page work for any supermarket.</p>
      </section>
    </GuidePage>
  )
}
