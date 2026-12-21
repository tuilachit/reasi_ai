import { useState } from 'react'
import CopyList from './CopyList.jsx'
import GuidePage from './GuidePage.jsx'
import './MealPlannerList.css'
import {
  cookingAmounts,
  DINNERS,
  listAsText,
  MAX_PEOPLE,
  pantryBasics,
  pickedDinners,
  plural,
  shoppingList,
  STARTING_PICKS,
} from './lib/dinners.js'

function DinnerPlanner() {
  const [picks, setPicks] = useState(STARTING_PICKS)
  const [people, setPeople] = useState(2)
  const dinners = pickedDinners(picks)
  const list = shoppingList(picks, people)
  const itemCount = list.reduce((sum, { items }) => sum + items.length, 0)

  const toggle = (id) =>
    setPicks(picks.includes(id) ? picks.filter((pick) => pick !== id) : [...picks, id])

  return (
    <>
      <section id="dinners">
        <h2>Pick your dinners</h2>
        <p>
          Four are ticked to start you off. Untick what you don&apos;t want and add what you do.
        </p>
        <label className="dinners-people">
          People eating
          <select value={people} onChange={(e) => setPeople(Number(e.target.value))}>
            {Array.from({ length: MAX_PEOPLE }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="dinners-picker">
          <legend>Dinners</legend>
          <div className="dinners-options">
            {DINNERS.map(({ id, name, main, vegetarian }) => (
              <label key={id}>
                <input type="checkbox" checked={picks.includes(id)} onChange={() => toggle(id)} />
                <span>
                  <strong>{name}</strong>
                  {main}
                  {vegetarian && ' (vegetarian)'}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="dinners-status" role="status">
          {dinners.length
            ? `${plural(dinners.length, 'dinner', 'dinners')} for ${plural(people, 'person', 'people')}, ${itemCount} things to buy.`
            : 'No dinners picked yet.'}
        </p>
      </section>

      <section id="list">
        <h2>Your shopping list</h2>
        {dinners.length ? (
          <>
            <p>
              This is everything for the dinners you ticked. Packs won&apos;t always match, so buy
              the nearest size up.
            </p>
            <div className="planner-list">
              {list.map(({ section, items }) => (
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
              <strong>Check you have:</strong> {pantryBasics(picks).join(', ')}.
            </p>
            <CopyList text={listAsText(picks, people)} />
          </>
        ) : (
          <p>
            Nothing to buy yet. <a href="#dinners">Tick at least one dinner</a> and the list will
            show up here.
          </p>
        )}
      </section>

      {dinners.length > 0 && (
        <section>
          <h2>How to cook them</h2>
          <p>
            These are simple examples with estimated amounts, and we haven&apos;t test-cooked them.
            Adjust them to how much your household eats, and check labels if anyone has an allergy.
          </p>
          <div className="dinners-recipes">
            {dinners.map((dinner) => (
              <div key={dinner.id}>
                <h3>{dinner.name}</h3>
                <p>
                  <strong>For {people}:</strong>{' '}
                  {cookingAmounts(dinner, people)
                    .map(({ name, amount }) => `${name.toLowerCase()} (${amount})`)
                    .join(', ')}
                  .
                </p>
                <p>{dinner.method}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export default function MealPlannerList() {
  return (
    <GuidePage
      path="/meal-planner-with-grocery-list"
      title="Meal planner with grocery list"
      endTitle="Want dinners planned to your budget too?"
    >
      <p className="legal-summary">
        Pick your dinners, set how many people are eating, and this page adds it all up into one
        shopping list. It&apos;s free, and you don&apos;t need to sign up or have the Reasi app.
      </p>

      <DinnerPlanner />

      <section>
        <h2>How to use it</h2>
        <ol className="planner-tips">
          <li>
            <strong>Count your cooking nights.</strong> Leave out the nights you&apos;re eating out
            or having leftovers.
          </li>
          <li>
            <strong>Tick that many dinners.</strong> To cook extra for lunches, set the number of
            people higher. Two people plus two lunches is four.
          </li>
          <li>
            <strong>Copy the list and check your kitchen.</strong> Delete what you already have, then
            add breakfasts, lunches and household things. The{' '}
            <a href="/printable-grocery-list">printable grocery list</a> has those sorted by aisle.
          </li>
        </ol>
        <p className="planner-fine">
          The page doesn&apos;t save your choices, so copy the list before you close it.
        </p>
      </section>

      <section>
        <h2>Pick dinners that share ingredients</h2>
        <p>
          Start with whatever comes in a pack you won&apos;t finish in one night, then choose a second
          dinner that uses the rest. A few pairs that work here:
        </p>
        <ul className="planner-tips">
          <li>
            <strong>Curry and dhal.</strong> For two people, each uses half a can of coconut milk.
            Cook both and one can does the lot.
          </li>
          <li>
            <strong>Tacos and fish finger wraps.</strong> One lettuce covers both for up to four people.
          </li>
          <li>
            <strong>Bolognese and beef noodles.</strong> Buy one bigger pack of mince and split it.
            The <a href="/unit-price-calculator">unit price calculator</a> shows whether the bigger
            pack really costs less per kg.
          </li>
          <li>
            <strong>Chicken stir-fry and tray bake.</strong> Both use chicken thighs, so one bigger
            pack covers two nights.
          </li>
          <li>
            <strong>Chilli and minestrone.</strong> Each uses half a can of tomatoes per person, so
            two cans cover both for two people.
          </li>
          <li>
            <strong>Quesadillas and tuna pasta bake.</strong> Both use frozen corn and grated cheese,
            which keep well if your plans change.
          </li>
        </ul>
        <p className="planner-fine">
          The list adds up every dinner before it rounds. Eggs, onions and cans go up to the next
          whole one, and weights go up to the next 50 g.
        </p>
      </section>

      <section id="budget">
        <h2>Plan meals to a budget</h2>
        <p>
          This page doesn&apos;t know prices, but the way you pick dinners still changes what the
          list costs.
        </p>
        <ul className="planner-tips">
          <li>
            <strong>Set your number first.</strong> Our{' '}
            <a href="/coles-meal-planner#budget">dinner budget calculator</a> shows how much your
            weekly budget leaves for each dinner. The{' '}
            <a href="/weekly-grocery-budget">weekly grocery budget guide</a> shows what households
            say they spend.
          </li>
          <li>
            <strong>Mix in cheaper protein.</strong> The dhal, minestrone, fried rice and frittata
            use lentils, beans and eggs instead of meat.
          </li>
          <li>
            <strong>Pick dinners that share packs</strong>, like the pairs above, so less ends up in
            the bin.
          </li>
          <li>
            <strong>Check unit prices on the big items.</strong> Mince, chicken and rice often come
            in several pack sizes. The{' '}
            <a href="/unit-price-calculator">unit price calculator</a> shows whether it does.
          </li>
        </ul>
      </section>

      <section id="month">
        <h2>Plan a month of meals and groceries</h2>
        <p>
          A monthly plan is four weekly plans. Here&apos;s a simple way to put one together:
        </p>
        <ol className="planner-tips">
          <li>
            <strong>Make four weekly lists.</strong> Use the planner above once for each week, with
            different dinners, and copy each list into your notes.
          </li>
          <li>
            <strong>Buy the things that keep once a month.</strong> Rice, pasta, lentils, cans and
            frozen vegetables last. Our{' '}
            <a href="/printable-grocery-list#monthly">monthly grocery list</a> covers the rest.
          </li>
          <li>
            <strong>Buy fresh food each week.</strong> Meat, vegetables, milk and bread won&apos;t last
            a month in the fridge.
          </li>
          <li>
            <strong>Repeat the weeks you liked.</strong> After a month you have four plans you can
            use again.
          </li>
        </ol>
        <p>
          For a page to write the week on, use the{' '}
          <a href="/printable-meal-planner">printable meal planner</a>.
        </p>
      </section>

      <section>
        <h2>Storing the leftovers</h2>
        <p>
          Put leftovers in small containers and get them into the fridge or freezer within two hours
          of cooking. Eat the ones in the fridge within two to four days. That&apos;s the advice from{' '}
          <a href="https://www.healthdirect.gov.au/blog/this-festive-season-do-not-give-your-loved-ones-food-poisoning">
            Healthdirect
          </a>
          , a government-funded health information service. Two days is the careful end, and it&apos;s what
          our other guides use.
        </p>
        <p>
          When you reheat them, Victoria&apos;s{' '}
          <a href="https://www.betterhealth.vic.gov.au/health/healthyliving/food-safety-when-cooking">
            Better Health Channel
          </a>{' '}
          says to get food steaming hot all the way through, above 75°C.
        </p>
        <p className="planner-fine">Both pages checked 14 December 2026.</p>
      </section>

      <section>
        <h2>How is this different from the Reasi app?</h2>
        <p>
          This page is a calculator with {DINNERS.length} set dinners. It doesn&apos;t know prices or your budget,
          and the list works at any supermarket.
        </p>
        <p>
          Reasi is an iPhone app that isn&apos;t out yet. It starts with your weekly budget, plans
          dinners to fit, and matches the list to products at four Coles stores in Sydney. Its prices
          are estimates, not live shelf prices. See{' '}
          <a href="/coles-meal-planner">how the Coles meal planner works</a>, or join the waitlist
          below.
        </p>
        <p className="planner-fine">Reasi is independent and not affiliated with Coles.</p>
      </section>
    </GuidePage>
  )
}
