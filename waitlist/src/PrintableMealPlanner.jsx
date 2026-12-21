import { useState } from 'react'
import { flushSync } from 'react-dom'
import GuidePage from './GuidePage.jsx'
import './PrintableGroceryList.css'
import './PrintableMealPlanner.css'
import { DINNERS } from './lib/dinners.js'
import { cell, DAYS, fillDinners, LAYOUTS, printRows, weekFrom } from './lib/mealPlan.js'

const SHOPPING_LINES = 30

// What a printer gets. The glist and glist-print classes bring the print rules from
// PrintableGroceryList.css: hide the page, show only this sheet, on A4.
function PrintSheet({ layout, rows }) {
  return (
    <div className="glist-print mplan-print">
      <p className="glist-print-head">
        <strong>Meal plan</strong>
        <span>Week of ____________</span>
        <span>Budget $________</span>
      </p>
      <table>
        <thead>
          <tr>
            <th>Day</th>
            {LAYOUTS[layout].columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ day, cells }) => (
            <tr key={day}>
              <th>{day}</th>
              {cells.map((text, i) => (
                <td key={LAYOUTS[layout].columns[i]}>{text}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="glist-print-name">Shopping list</p>
      <ul>
        {Array.from({ length: SHOPPING_LINES }, (_, i) => (
          <li key={i} />
        ))}
      </ul>
      <p className="glist-print-foot">Free printable meal planner from reasiai.com</p>
    </div>
  )
}

function Planner() {
  const [layout, setLayout] = useState('dinners')
  const [start, setStart] = useState('Monday')
  const [plan, setPlan] = useState({})
  const [blank, setBlank] = useState(false)
  const days = weekFrom(start)
  const typed = Object.values(plan).some((text) => text.trim())

  const change = (key, text) => {
    setPlan({ ...plan, [key]: text })
    setBlank(false)
  }

  // flushSync puts the chosen sheet on the page before the print window copies it.
  const printAs = (nextBlank) => {
    flushSync(() => setBlank(nextBlank))
    window.print()
  }

  const actions = (
    <div className="glist-actions">
      <button
        type="button"
        className="planner-cta glist-button"
        disabled={!typed}
        onClick={() => printAs(false)}
      >
        Print my plan
      </button>
      <button
        type="button"
        className="glist-button glist-button--plain"
        onClick={() => printAs(true)}
      >
        Print it blank
      </button>
      <button
        type="button"
        className="glist-button glist-button--plain"
        onClick={() => {
          setPlan(fillDinners(plan, days))
          setBlank(false)
        }}
      >
        Fill empty dinners with ideas
      </button>
      {typed && (
        <button
          type="button"
          className="glist-button glist-button--plain"
          onClick={() => setPlan({})}
        >
          Clear
        </button>
      )}
    </div>
  )

  return (
    <>
      <section id="planner" className="glist mplan">
        <h2>Fill in your week</h2>
        <p>
          What you type stays on this page only. It isn&apos;t saved, so print before you close or
          reload it.
        </p>
        <div className="mplan-options">
          <label>
            <span>Show</span>
            <select value={layout} onChange={(e) => setLayout(e.target.value)}>
              {Object.entries(LAYOUTS).map(([id, { name }]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Week starts on</span>
            <select value={start} onChange={(e) => setStart(e.target.value)}>
              {DAYS.map((day) => (
                <option key={day}>{day}</option>
              ))}
            </select>
          </label>
        </div>
        {actions}
        <div className={`mplan-days mplan-days--${layout}`}>
          {days.map((day) => (
            <fieldset key={day}>
              <legend>{day}</legend>
              {LAYOUTS[layout].columns.map((column) => (
                <label key={column}>
                  <span>{column}</span>
                  <input
                    type="text"
                    autoComplete="off"
                    maxLength={60}
                    value={plan[cell(day, column)] ?? ''}
                    onChange={(e) => change(cell(day, column), e.target.value)}
                  />
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        {actions}
      </section>
      <PrintSheet layout={layout} rows={printRows(layout, days, blank ? {} : plan)} />
    </>
  )
}

export default function PrintableMealPlanner() {
  return (
    <GuidePage
      path="/printable-meal-planner"
      title="Free printable weekly meal planner"
      endTitle="Want the week planned to your budget?"
    >
      <p className="legal-summary">
        Print this weekly meal planner blank for the fridge, or type your meals in first. Choose
        dinners only or breakfast, lunch and dinner. It fits one A4 page, with space underneath for
        your shopping list.
      </p>
      <p className="planner-fine">
        No sign-up. To keep a PDF instead of paper, choose Save as PDF where your browser asks
        which printer to use.
      </p>

      <Planner />

      <section>
        <h2>How to plan a week of meals</h2>
        <ol className="planner-tips">
          <li>
            <strong>Look in the fridge and freezer first.</strong> Write down what needs using up and
            give it a night early in the week.
          </li>
          <li>
            <strong>Mark the busy nights.</strong> Late training, night shifts and dinners out come
            first. Put your quickest meals there.
          </li>
          <li>
            <strong>Fill in the other dinners.</strong> Two that share an ingredient, such as a bag of
            carrots or a pack of mince, mean less left over.
          </li>
          <li>
            <strong>Put fresh fish and meat early.</strong> Check the use-by dates, and freeze what
            you won&apos;t cook in time.
          </li>
          <li>
            <strong>Leave one night open.</strong> Use it for leftovers, or move a dinner there when
            plans change.
          </li>
          <li>
            <strong>Write the shopping list last.</strong> Go through each meal and add only what you
            don&apos;t already have.
          </li>
        </ol>
      </section>

      <section>
        <h2>Dinners only, or every meal?</h2>
        <p>
          Start with dinners only if you&apos;re new to planning. Dinner is usually the meal that
          needs the most deciding, and a short plan is easier to stick to. The Notes column is for
          who&apos;s cooking, what to defrost or who&apos;s out.
        </p>
        <p>
          Plan all three if you pack lunches, or want last night&apos;s dinner to become
          tomorrow&apos;s lunch.
        </p>
        <p>
          For the food itself, our <a href="/meal-planner-with-grocery-list">meal planner with
          grocery list</a> has {DINNERS.length} easy dinners and adds up the ingredients for you. If you shop at
          Coles, there&apos;s an <a href="/coles-meal-planner#week">example week for two</a>.
        </p>
      </section>

      <section className="planner-questions">
        <h2>Common questions</h2>
        <h3>Is it really free?</h3>
        <p>Yes. There&apos;s no sign-up and no email needed to print it.</p>
        <h3>Can I save my plan for next week?</h3>
        <p>
          Not on this page. Nothing you type is stored or sent to us. Save it as a PDF if you want to
          keep a copy.
        </p>
        <h3>Where do the dinner ideas come from?</h3>
        <p>
          The button uses the same {DINNERS.length} simple dinners as our{' '}
          <a href="/meal-planner-with-grocery-list">meal planner with grocery list</a>, where you can
          see the ingredients and steps. They don&apos;t account for allergies or diets, so swap any
          that don&apos;t suit you.
        </p>
        <h3>Is there a matching shopping list?</h3>
        <p>
          Yes. The <a href="/printable-grocery-list">printable grocery list</a> is sorted by
          supermarket section. Print it on the back of your plan.
        </p>
      </section>
    </GuidePage>
  )
}
