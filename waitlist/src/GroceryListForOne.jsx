import CopyList from './CopyList.jsx'
import GuidePage from './GuidePage.jsx'
import './GroceryBudget.css'
import './GroceryListForOne.css'
import './MealPlannerList.css'
import { cookingAmounts, DINNERS, pantryBasics, pickedDinners, shoppingList } from './lib/dinners.js'
import { FOR_ONE_DINNERS, FOR_ONE_WEEK, forOneListText, SERVES } from './lib/forOne.js'

const HEALTHDIRECT =
  'https://www.healthdirect.gov.au/blog/this-festive-season-do-not-give-your-loved-ones-food-poisoning'

const dinners = pickedDinners(FOR_ONE_DINNERS)
const nameOf = (id) => dinners.find((dinner) => dinner.id === id).name

export default function GroceryListForOne() {
  const list = shoppingList(FOR_ONE_DINNERS, SERVES)
  return (
    <GuidePage
      path="/grocery-list-for-one-person"
      title="Grocery list for one person for a week"
      endTitle="Want a week like this planned to your budget?"
    >
      <p className="legal-summary">
        Cooking for one usually means half a pack left over. This week fixes that: cook four
        dinners, make two serves of each, and eat eight meals from one shop. The four dinners share
        their packs, so very little is left at the end.
      </p>
      <p className="planner-fine">
        Free, with no sign-up. The amounts are estimates and we haven&apos;t test-cooked the
        dinners, so adjust them to how much you eat.
      </p>

      <section id="week">
        <h2>The week at a glance</h2>
        <table className="grocery-table week-table">
          <caption>Four cooking nights, eight serves</caption>
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">Dinner</th>
              <th scope="col">Tip</th>
            </tr>
          </thead>
          <tbody>
            {FOR_ONE_WEEK.map(({ day, cook, eat, note }) => (
              <tr key={day}>
                <th scope="row">{day}</th>
                <td>{cook ? `Cook ${nameOf(cook).toLowerCase()}` : `${nameOf(eat)}, leftovers`}</td>
                <td>{note ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Every leftover is eaten the next day, which keeps it inside the safe time for the fridge.
          If your plans change, freeze the second serve on the night you cook it.
        </p>
      </section>

      <section id="list">
        <h2>The shopping list</h2>
        <p>Everything for the four dinners, two serves each. Packs won&apos;t always match, so buy the nearest size up.</p>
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
          <strong>Check you have:</strong> {pantryBasics(FOR_ONE_DINNERS).join(', ')}.
        </p>
        <CopyList text={forOneListText()} />
        <p className="planner-fine">
          This covers dinners only. Add breakfasts, lunches and household things from the{' '}
          <a href="/printable-grocery-list">printable grocery list</a>.
        </p>
      </section>

      <section>
        <h2>How every pack gets used</h2>
        <ul className="planner-tips">
          <li>
            <strong>One 500 g pack of mince, two dinners.</strong> Half goes in the bolognese.
            Freeze the other half flat in a bag on day 1 and it thaws overnight for the noodles.
          </li>
          <li>
            <strong>One can of coconut milk, two dinners.</strong> The curry and the dhal each use
            half.
          </li>
          <li>
            <strong>Two cans of tomatoes, with half a can spare.</strong> Keep the spare half in a
            covered container in the fridge and use it within a couple of days, or freeze it for
            next week&apos;s bolognese. The spare spinach goes in a sandwich or with eggs.
          </li>
          <li>
            <strong>Frozen vegetables can&apos;t wilt.</strong> The peas and stir-fry vegetables
            wait in the freezer until you need them, so a change of plans costs nothing.
          </li>
          <li>
            <strong>Check the chicken&apos;s use-by date.</strong> If it&apos;s before day 3, freeze
            the chicken when you get home and thaw it in the fridge the night before.
          </li>
        </ul>
      </section>

      <section>
        <h2>How to cook them</h2>
        <div className="dinners-recipes">
          {dinners.map((dinner) => (
            <div key={dinner.id}>
              <h3>{dinner.name}</h3>
              <p>
                <strong>For two serves:</strong>{' '}
                {cookingAmounts(dinner, SERVES)
                  .map(({ name, amount }) => `${name.toLowerCase()} (${amount})`)
                  .join(', ')}
                .
              </p>
              <p>{dinner.method}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Storing the second serve</h2>
        <p>
          Put the second serve in a container and into the fridge within two hours of cooking.{' '}
          <a href={HEALTHDIRECT}>Healthdirect</a>, a government-funded health information
          service, says to eat fridge leftovers within two to four days. This plan uses the next day,
          well inside that.
        </p>
        <p className="planner-fine">Checked 14 December 2026.</p>
      </section>

      <section className="planner-questions">
        <h2>Common questions</h2>
        <h3>How much should groceries cost for one person a week?</h3>
        <p>
          In two 2026 surveys, people living alone said they spend $121 to $152 a week. See our{' '}
          <a href="/weekly-grocery-budget">weekly grocery budget guide</a> for the figures and how
          to work out your own. We don&apos;t price this list, because prices change every week and
          from store to store.
        </p>
        <h3>Can I swap a dinner?</h3>
        <p>
          Yes. The <a href="/meal-planner-with-grocery-list">meal planner with grocery list</a> has{' '}
          {DINNERS.length} dinners. Set it to 2 people and tick four dinners to get the same kind of list for two
          serves each.
        </p>
        <h3>Is it vegetarian?</h3>
        <p>
          The dhal is. For a fully vegetarian week, use the meal planner and pick the dhal, the
          frittata, the quesadillas, the egg fried rice and the minestrone.
        </p>
      </section>
    </GuidePage>
  )
}
