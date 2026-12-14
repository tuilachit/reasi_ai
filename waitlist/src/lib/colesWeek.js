// One example week for two people. The shopping list is added up from the dinners below, so
// changing a dinner changes the list with it.

const ITEMS = {
  potatoes: ['Fruit and veg', 'Potatoes', 'g'],
  carrots: ['Fruit and veg', 'Carrots', ''],
  onions: ['Fruit and veg', 'Brown onions', ''],
  broccoli: ['Fruit and veg', 'Broccoli', 'heads'],
  capsicum: ['Fruit and veg', 'Red capsicums', ''],
  spinach: ['Fruit and veg', 'Baby spinach', 'g'],
  garlic: ['Fruit and veg', 'Garlic', 'cloves'],
  lemon: ['Fruit and veg', 'Lemon', ''],
  chicken: ['Meat', 'Chicken thigh fillets', 'g'],
  mince: ['Meat', 'Beef mince', 'g'],
  eggs: ['Dairy and eggs', 'Eggs', ''],
  cheese: ['Dairy and eggs', 'Grated tasty cheese', 'g'],
  peas: ['Freezer', 'Frozen peas', 'g'],
  rice: ['Pantry', 'Rice', 'g'],
  pasta: ['Pantry', 'Pasta', 'g'],
  tomatoes: ['Pantry', 'Chopped tomatoes, 400 g', 'cans'],
  kidneyBeans: ['Pantry', 'Kidney beans, 400 g', 'can'],
  chickpeas: ['Pantry', 'Chickpeas, 400 g', 'can'],
}

export const WEEK = [
  {
    day: 'Monday',
    dinner: 'Chicken, potato and broccoli tray bake',
    note: 'Roast the chicken, potatoes, carrots and onion, then add the broccoli near the end. Finish with lemon.',
    uses: { chicken: 300, potatoes: 500, broccoli: 1, carrots: 2, onions: 1, garlic: 2, lemon: 1 },
  },
  {
    day: 'Tuesday',
    dinner: 'Beef and bean chilli with rice',
    note: 'Makes four serves. Keep two for Thursday, and cook double the rice for Wednesday.',
    uses: {
      mince: 500,
      kidneyBeans: 1,
      tomatoes: 1,
      onions: 1,
      capsicum: 1,
      carrots: 1,
      garlic: 2,
      rice: 300,
    },
  },
  {
    day: 'Wednesday',
    dinner: 'Egg fried rice with peas and carrot',
    note: "Uses Tuesday's extra rice. Put it in the fridge as soon as it stops steaming.",
    uses: { eggs: 4, peas: 150, carrots: 1, onions: 1, garlic: 1 },
  },
  {
    day: 'Thursday',
    dinner: 'Baked potatoes with leftover chilli',
    note: 'Heat the chilli until steaming all the way through, then top with cheese.',
    uses: { potatoes: 500, cheese: 50 },
  },
  {
    day: 'Friday',
    dinner: 'Tomato, chickpea and spinach pasta',
    note: 'Makes four serves. Keep two for Sunday.',
    uses: { pasta: 400, tomatoes: 2, chickpeas: 1, spinach: 120, onions: 1, garlic: 2 },
  },
  {
    day: 'Saturday',
    dinner: 'Honey soy chicken stir-fry with rice',
    note: 'Uses the chicken you froze. Thaw it in the fridge from Friday night.',
    uses: { chicken: 300, broccoli: 1, capsicum: 1, carrots: 1, garlic: 2, rice: 150 },
  },
  {
    day: 'Sunday',
    dinner: 'Cheesy pasta bake',
    note: "Friday's leftover pasta, topped with cheese and baked until bubbling.",
    uses: { cheese: 80 },
  },
]

export const PANTRY_BASICS = [
  'olive oil',
  'soy sauce',
  'honey',
  'chilli powder',
  'ground cumin',
  'dried oregano',
  'salt and pepper',
]

function formatAmount(amount, unit) {
  if (unit === 'g') return amount >= 1000 ? `${amount / 1000} kg` : `${amount} g`
  return unit ? `${amount} ${unit}` : String(amount)
}

export function shoppingList(week = WEEK) {
  const totals = {}
  for (const { uses } of week) {
    for (const [item, amount] of Object.entries(uses)) totals[item] = (totals[item] ?? 0) + amount
  }
  const sections = new Map()
  for (const [item, [section, name, unit]] of Object.entries(ITEMS)) {
    if (!totals[item]) continue
    if (!sections.has(section)) sections.set(section, [])
    sections.get(section).push({ name, amount: formatAmount(totals[item], unit) })
  }
  return [...sections].map(([section, items]) => ({ section, items }))
}

// What's left for each dinner once everything else in the trolley is paid for.
// Returns null until the numbers make sense.
export function dinnerBudget({ budget, other, dinners, people }) {
  const [b, o, d, p] = [budget, other, dinners, people].map(Number)
  if (![b, o, d, p].every(Number.isFinite) || b <= 0 || o < 0 || d < 1 || p < 1 || o >= b) return null
  return { total: b - o, perDinner: (b - o) / d, perServe: (b - o) / d / p }
}
