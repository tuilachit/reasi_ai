import GuidePage from './GuidePage.jsx'
import './GroceryBudget.css'

const FINDER = 'https://www.finder.com.au/budgeting/average-grocery-bill'
const COMPARE = 'https://www.comparethemarket.com.au/household-budget-barometer/average-grocery-bill/'
const COMPARE_SURVEY =
  'https://www.comparethemarket.com.au/news/australia-most-worrying-bill-2026-groceries-spend-on-shopping/'
const DIET_STUDY = 'https://mdpi.com/1660-4601/22/5/768'
const ABS_SPENDING =
  'https://www.abs.gov.au/statistics/economy/finance/household-expenditure-survey-australia-summary-results/2015-16'
const ABS_PRICES =
  'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia/oct-2026'

// Weekly dollars: Compare the Market (August 2026), then Finder (March 2026).
const surveys = [
  ['One person', 121, 152],
  ['Couple, no children', 174, 200],
  ['Single parent with children', 216, 229],
  ['Couple with children', 257, 274],
]

const dollars = (n) => `$${n.toLocaleString('en-AU')}`
// A year has 52 weeks, so a month is 52 / 12 weeks, about 4.33, not 4.
const perMonth = (weekly) => Math.round((weekly * 52) / 12)
const weeklyRows = surveys.map(([name, ...weekly]) => [name, ...weekly.map(dollars)])
const monthlyRows = surveys.map(([name, low, high]) => [
  name,
  `${dollars(Math.min(low, high))} to ${dollars(Math.max(low, high))}`,
  `${dollars(perMonth(Math.min(low, high)))} to ${dollars(perMonth(Math.max(low, high)))}`,
])

const healthyDiet = [
  ['One man aged 31 to 50', '$208', '$104'],
  ['Woman, boy of 14, girl of 8', '$569', '$285'],
  ['Man, woman, boy of 14, girl of 8', '$776', '$388'],
]

// ABS table 9.3A. Food at home is all food and non-alcoholic drinks less meals out and fast foods.
const absSpending = [
  ['One person', '$71', '$35', '$16'],
  ['Couple only', '$148', '$79', '$36'],
  ['Single parent with dependent children', '$149', '$51', '$16'],
  ['Couple with dependent children', '$222', '$106', '$36'],
]

// ABS table 9.3A again. Cleaning: dishwashing, laundry, toilet and other cleaners, polishes. Paper
// and wraps: toilet paper, tissues, paper towels, food wrap, bin bags. Toiletries: soap, deodorant,
// hair care, other toiletries and cosmetics.
const absCleaning = [
  ['One person', '$1.93', '$1.57', '$4.54'],
  ['Couple only', '$3.82', '$3.18', '$10.18'],
  ['Single parent with dependent children', '$2.94', '$2.68', '$9.64'],
  ['Couple with dependent children', '$5.08', '$4.41', '$15.95'],
]

function Table({ caption, head, rows }) {
  return (
    <table className="grocery-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {head.map((label) => (
            <th key={label} scope="col">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...amounts]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {amounts.map((amount, i) => (
              <td key={head[i + 1]}>{amount}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function GroceryBudget() {
  return (
    <GuidePage
      path="/weekly-grocery-budget"
      title="How much should groceries cost for one person a week?"
      endTitle="Want dinners planned to your number?"
    >
      <p className="legal-summary">
        In two 2026 surveys, Australians living alone said they spend about $121 to $152 a week on
        groceries, or about $524 to $659 a month. Couples said $174 to $200 a week, and couples with
        children $257 to $274.{' '}
        <a href="#cleaning">Cleaning supplies</a> are a small part: we&apos;d allow about $6 a week on
        top of a $120 food budget.
      </p>
      <p className="planner-fine">
        That&apos;s what people say they spend, not what you should spend. There is no official right
        amount in the sources below. We checked the cleaning figures on 17 December 2026 and the rest on
        14 December 2026.
      </p>

      <section>
        <h2>Average weekly grocery spend in 2026</h2>
        <Table
          caption="What households say they spend a week, rounded to the dollar"
          head={['Household', 'Compare the Market, August', 'Finder, March']}
          rows={weeklyRows}
        />
        <p>
          Sources: <a href={COMPARE}>Compare the Market</a> and <a href={FINDER}>Finder</a>.
        </p>
        <p>
          The two surveys don&apos;t match, so we show both rather than an average. They ran in
          different months with different people. Compare the Market says it{' '}
          <a href={COMPARE_SURVEY}>surveyed 3,078 adults</a>. Finder&apos;s page doesn&apos;t give a
          sample size.
        </p>
        <p>
          Neither page says whether &ldquo;groceries&rdquo; includes alcohol, cleaning products or
          pet food. People may have counted different things, so treat these as a rough guide.
        </p>
        <p>
          <strong>Living alone costs more per person.</strong> In these surveys a couple spends about
          32% to 44% more than one person, not double. Half a couple&apos;s budget is well short of
          what single people say they spend.
        </p>
      </section>

      <section id="monthly">
        <h2>Average grocery bill per month</h2>
        <p>
          To turn a weekly amount into a monthly one, multiply by 52 and divide by 12. Months
          aren&apos;t exactly four weeks, so multiplying by four leaves out about $40 to $50 a month
          for one person.
        </p>
        <Table
          caption="The same 2026 survey figures, as a weekly and a monthly range"
          head={['Household', 'Per week', 'Per month']}
          rows={monthlyRows}
        />
        <p className="planner-fine">
          Our sums from the two surveys above, rounded to the dollar. Neither survey asked people
          for a monthly figure.
        </p>
      </section>

      <section>
        <h2>What does a healthy diet cost?</h2>
        <p>
          Surveys show spending, not need. For that, a{' '}
          <a href={DIET_STUDY}>study of the Illawarra in NSW</a> priced a diet based on the
          Australian Dietary Guidelines in April 2024.
        </p>
        <Table
          caption="Cost of the recommended diet, April 2024 prices"
          head={['Household', 'Per fortnight', 'Per week']}
          rows={healthyDiet}
        />
        <p>
          The study reports fortnights. We halved them. The diet leaves out alcohol, takeaway and
          junk food. The study prices food and drink, so allow extra for{' '}
          <a href="#cleaning">cleaning products and toiletries</a>.
        </p>
        <p>
          It used popular brands at full price and assumed no food is wasted. Specials and store
          brands could bring your cost down, while waste would push it up.
        </p>
        <p>
          The family figure is well above what families report spending. The two measure different
          things: the study prices everything a set family would eat, including a 14-year-old, while
          the surveys average families of many ages and eating habits.
        </p>
      </section>

      <section id="cleaning">
        <h2>How much should you allow for cleaning supplies?</h2>
        <p>
          For one person, <strong>about 5 cents for every dollar you spend on food at home</strong>.
          On a $120 food budget that&apos;s about $6 a week for cleaning, laundry, toilet paper,
          wraps and bin bags. Add toiletries and cosmetics and it&apos;s about $14.
        </p>
        <p>
          That&apos;s our sum, not a survey answer. It comes from the latest detailed{' '}
          <a href={ABS_SPENDING}>household spending survey</a> by the Australian Bureau of Statistics
          (ABS), which is from 2015-16. The dollars are old, so we used the share. It was about 4 to 5
          cents for the other households in the table too.
        </p>
        <Table
          caption="Average weekly spending in 2015-16, not adjusted for inflation"
          head={['Household', 'Cleaning and laundry', 'Paper, wraps and bin bags', 'Toiletries and cosmetics']}
          rows={absCleaning}
        />
        <p>
          We added up the survey&apos;s separate items, such as dishwashing and laundry detergent,
          toilet paper and shampoo. Prices may have moved differently for food and cleaning products
          since then, so use it as a starting point.
        </p>
        <p>
          <strong>Expect it to be lumpy.</strong> Laundry liquid and toilet paper last for weeks, so
          you might buy several in one shop and none in the next. Putting a few dollars aside each
          week covers the big ones. To see which pack is better value, use our{' '}
          <a href="/unit-price-calculator">unit price calculator</a>.
        </p>
      </section>

      <section>
        <h2>How much goes on eating out and alcohol?</h2>
        <p>
          The same <a href={ABS_SPENDING}>ABS survey from 2015-16</a> splits these out. Use it to see
          how spending divides up, not as today&apos;s prices.
        </p>
        <Table
          caption="Average weekly spending in 2015-16, not adjusted for inflation"
          head={['Household', 'Food at home', 'Meals out', 'Alcohol']}
          rows={absSpending}
        />
        <p>
          Food at home is our sum: all food and non-alcoholic drinks, less meals out and fast food.
          Alcohol includes drinks bought at venues. Cleaning products are in the{' '}
          <a href="#cleaning">table above</a>.
        </p>
        <p>
          For one person, meals out were about a third of all food spending. If your number looks
          high, check whether takeaway is in it.
        </p>
        <p>
          We haven&apos;t scaled the older figures up to 2026, because shopping habits change as well
          as prices. The ABS says <a href={ABS_PRICES}>food prices rose 3.5%</a> in the year to
          October 2026, and that includes meals out.
        </p>
      </section>

      <section id="own">
        <h2>Work out your own number</h2>
        <p>Your last month of shopping will tell you more than a national average.</p>
        <ol className="planner-tips">
          <li>
            <strong>Collect four normal weeks.</strong> Use receipts or your bank statement. Include
            the small top-up shops.
          </li>
          <li>
            <strong>Decide what counts.</strong> Take out alcohol and takeaway. Keep cleaning products
            and toiletries in if you buy them with your food, and do it the same way each time.
          </li>
          <li>
            <strong>Add it up and divide by four.</strong> For example, shops of $140, $95, $160 and
            $125 come to $520, or $130 a week.
          </li>
          <li>
            <strong>Compare it with your pay.</strong> Take out rent, bills and transport first. If
            the groceries don&apos;t fit in what&apos;s left, look for one or two things to change.
          </li>
        </ol>
        <p>
          Once you have a weekly number, our{' '}
          <a href="/coles-meal-planner#budget">dinner budget calculator</a> shows how much that leaves
          for each dinner. There&apos;s also an{' '}
          <a href="/coles-meal-planner#week">example week of dinners for two</a>, and a{' '}
          <a href="/grocery-list-for-one-person">grocery list for one person</a> that uses every
          pack.
        </p>
      </section>

      <section id="help">
        <h2>If that&apos;s more than you can afford</h2>
        <p>You can ask for help with food. These are good places to start:</p>
        <ul className="planner-tips">
          <li>
            <strong>Foodbank NSW &amp; ACT.</strong> Its{' '}
            <a href="https://findfood.foodbank.org.au/nsw-act">Find Food map</a> lists nearby places
            offering groceries, food vouchers or cooked meals. Call before you go, as opening hours
            can change.
          </li>
          <li>
            <strong>Ask Izzy.</strong> This <a href="https://askizzy.org.au/">not-for-profit directory</a>{' '}
            lists support services near you, including food.
          </li>
          <li>
            <strong>National Debt Helpline.</strong> If bills are eating your food money, call{' '}
            <a href="tel:1800007007">1800 007 007</a>, weekdays 9.30 am to 4.30 pm. Its{' '}
            <a href="https://ndh.org.au/">financial counselling</a> is free and confidential.
          </li>
        </ul>
      </section>

      <section className="planner-questions">
        <h2>Common questions</h2>
        <h3>Is $50 a week enough for groceries for one person?</h3>
        <p>
          It would be very hard. $50 is less than half of what single people said they spend in
          both 2026 surveys, and less than half of the $104 a week the Illawarra study found for one
          man&apos;s healthy diet in 2024. If $50 is all you have, the{' '}
          <a href="#help">services below</a> can help with food.
        </p>
        <h3>Is $100 a week enough for one person?</h3>
        <p>
          It can be tight. It&apos;s below both 2026 survey averages, and just under the $104 a week
          the Illawarra study found for one man&apos;s healthy diet in 2024. Your needs, your
          local shops and how much you cook all change the answer.
        </p>
        <h3>Is $100 a week on groceries too much?</h3>
        <p>
          Not for most households. It&apos;s less than the 2026 survey averages for one person
          ($121 and $152) and well under those for couples ($174 and $200). It&apos;s only high
          next to your own past spending, so <a href="#own">work out your own number</a>.
        </p>
        <h3>How much do two people spend on groceries a week in Australia?</h3>
        <p>
          Couples with no children said $174 a week to Compare the Market in August 2026 and $200
          to Finder in March 2026. That&apos;s about $754 to $867 a month. So $200 a week is
          normal for two.
        </p>
        <h3>How much does a family of four spend on groceries a week?</h3>
        <p>
          The surveys don&apos;t give a family of four. Couples with children, of any number and
          age, said $257 to $274 a week. The Illawarra study priced a healthy diet for two adults, a
          boy of 14 and a girl of 8 at $388 a week in 2024, because it counts everything the
          guidelines say a growing family should eat.
        </p>
        <h3>Is this financial advice?</h3>
        <p>
          No. It&apos;s general information. Reasi is independent and not affiliated with any
          organisation named here.
        </p>
      </section>
    </GuidePage>
  )
}
