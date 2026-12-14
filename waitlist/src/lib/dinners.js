// Simple example dinners with estimated amounts. `uses` is per person, in eighths at the finest, so
// a quarter of an onion stays exact. Rounding up happens once, on the combined list.

const CAN = ['can', 'cans']

const ITEMS = {
  potatoes: ['Fruit and veg', 'Potatoes', 'g'],
  pumpkin: ['Fruit and veg', 'Pumpkin', 'g'],
  carrots: ['Fruit and veg', 'Carrots'],
  onions: ['Fruit and veg', 'Brown onions'],
  zucchini: ['Fruit and veg', 'Zucchini'],
  capsicum: ['Fruit and veg', 'Red capsicums'],
  freshTomatoes: ['Fruit and veg', 'Fresh tomatoes'],
  lettuce: ['Fruit and veg', 'Iceberg lettuce'],
  spinach: ['Fruit and veg', 'Baby spinach', 'g'],
  garlic: ['Fruit and veg', 'Garlic', ['clove', 'cloves']],
  bread: ['Bread', 'Bread', ['slice', 'slices']],
  tortillas: ['Bread', 'Flour tortillas'],
  mince: ['Meat', 'Beef mince', 'g'],
  chicken: ['Meat', 'Chicken thigh fillets', 'g'],
  sausages: ['Meat', 'Sausages'],
  eggs: ['Dairy and eggs', 'Eggs'],
  cheese: ['Dairy and eggs', 'Grated tasty cheese', 'g'],
  milk: ['Dairy and eggs', 'Milk', 'ml'],
  peas: ['Freezer', 'Frozen peas', 'g'],
  corn: ['Freezer', 'Frozen corn', 'g'],
  stirFryVeg: ['Freezer', 'Frozen stir-fry vegetables', 'g'],
  fishFingers: ['Freezer', 'Fish fingers'],
  pasta: ['Pantry', 'Pasta', 'g'],
  rice: ['Pantry', 'Rice', 'g'],
  noodles: ['Pantry', 'Dried egg noodles', 'g'],
  lentils: ['Pantry', 'Red lentils', 'g'],
  tomatoes: ['Pantry', 'Chopped tomatoes, 400 g', CAN],
  coconutMilk: ['Pantry', 'Coconut milk, 400 ml', CAN],
  blackBeans: ['Pantry', 'Black beans, 400 g', CAN],
  whiteBeans: ['Pantry', 'Cannellini beans, 400 g', CAN],
  tuna: ['Pantry', 'Tuna, 185 g', CAN],
  tacoShells: ['Pantry', 'Taco shells'],
}

export const DINNERS = [
  {
    id: 'bolognese',
    name: 'Spaghetti bolognese',
    main: 'Beef mince, pasta, carrot',
    uses: { mince: 125, pasta: 100, tomatoes: 0.5, onions: 0.25, carrots: 0.5, garlic: 1 },
    basics: ['oil', 'dried oregano'],
    method:
      'Fry the chopped onion, carrot and garlic, then brown the mince. Add the tomatoes and oregano, simmer for 25 minutes and serve over the pasta.',
  },
  {
    id: 'tacos',
    name: 'Beef tacos',
    main: 'Beef mince, taco shells, lettuce',
    uses: { mince: 125, tacoShells: 3, lettuce: 0.125, freshTomatoes: 0.5, cheese: 30 },
    basics: ['oil', 'ground cumin', 'paprika'],
    method:
      'Brown the mince with the cumin and paprika until no pink is left. Warm the shells and fill them with mince, lettuce, tomato and cheese.',
  },
  {
    id: 'curry',
    name: 'Mild chicken curry with rice',
    main: 'Chicken, coconut milk, peas',
    uses: {
      chicken: 150,
      rice: 75,
      coconutMilk: 0.25,
      onions: 0.25,
      carrots: 0.5,
      peas: 50,
      garlic: 1,
    },
    basics: ['oil', 'curry powder'],
    method:
      'Fry the onion, garlic and curry powder, then add the chopped chicken, carrot and coconut milk. Simmer for about 20 minutes until the chicken is cooked through, adding the peas near the end, and serve with rice.',
  },
  {
    id: 'dhal',
    name: 'Red lentil dhal with rice',
    main: 'Lentils, coconut milk, spinach',
    vegetarian: true,
    uses: {
      lentils: 75,
      rice: 75,
      coconutMilk: 0.25,
      tomatoes: 0.25,
      onions: 0.25,
      spinach: 30,
      garlic: 1,
    },
    basics: ['oil', 'curry powder'],
    method:
      'Fry the onion, garlic and curry powder, then add the rinsed lentils, tomatoes, coconut milk and enough water to cover. Simmer for 20 to 25 minutes until soft, stir in the spinach and serve with rice.',
  },
  {
    id: 'sausages',
    name: 'Sausages, mash and peas',
    main: 'Sausages, potatoes, peas',
    uses: { sausages: 2, potatoes: 250, peas: 75, onions: 0.5, milk: 25 },
    basics: ['oil', 'butter', 'gravy powder'],
    method:
      'Cook the sausages right through in a pan with the sliced onion. Boil the potatoes until soft, mash them with the milk and a little butter, and serve with peas and gravy.',
  },
  {
    id: 'frittata',
    name: 'Potato and zucchini frittata',
    main: 'Eggs, potatoes, zucchini',
    vegetarian: true,
    uses: { eggs: 2, potatoes: 150, zucchini: 0.5, onions: 0.25, cheese: 30 },
    basics: ['oil'],
    method:
      'Boil the sliced potato until just soft, then fry it with the onion and zucchini in an ovenproof pan. Pour over the beaten eggs and cheese and bake at 180°C until set in the middle. Use two pans for more than four people.',
  },
  {
    id: 'tuna',
    name: 'Tuna and corn pasta bake',
    main: 'Tuna, pasta, corn',
    uses: { tuna: 0.5, pasta: 100, corn: 50, cheese: 40, milk: 125 },
    basics: ['butter', 'plain flour'],
    method:
      'Melt a little butter, stir in the same amount of flour, then whisk in the milk until it thickens. Mix with the cooked pasta, tuna and corn, top with the cheese and bake at 200°C until golden.',
  },
  {
    id: 'quesadillas',
    name: 'Black bean and corn quesadillas',
    main: 'Black beans, tortillas, cheese',
    vegetarian: true,
    uses: { blackBeans: 0.25, tortillas: 2, corn: 50, capsicum: 0.25, cheese: 40 },
    basics: ['oil', 'ground cumin'],
    method:
      'Fry the capsicum, corn, drained beans and cumin, then mash roughly. Spread over half of each tortilla, add the cheese, fold and toast in a dry pan until crisp.',
  },
  {
    id: 'noodles',
    name: 'Beef and vegetable noodles',
    main: 'Beef mince, noodles, frozen vegetables',
    uses: { mince: 125, noodles: 75, stirFryVeg: 150, garlic: 1 },
    basics: ['oil', 'soy sauce', 'honey'],
    method:
      'Brown the mince with the garlic, then add the frozen vegetables and cook until hot. Toss through the cooked noodles with soy sauce and a little honey.',
  },
  {
    id: 'soup',
    name: 'Pumpkin soup with cheese on toast',
    main: 'Pumpkin, potato, bread',
    vegetarian: true,
    uses: { pumpkin: 350, potatoes: 100, onions: 0.25, garlic: 1, bread: 2, cheese: 30 },
    basics: ['oil', 'vegetable stock'],
    method:
      'Fry the onion and garlic, add the peeled pumpkin, potato and enough stock to cover, and simmer until soft. Blend until smooth and serve with cheese grilled on toast.',
  },
  {
    id: 'wraps',
    name: 'Fish finger wraps',
    main: 'Fish fingers, tortillas, lettuce',
    uses: { fishFingers: 4, tortillas: 2, lettuce: 0.125, carrots: 0.5 },
    basics: ['mayonnaise'],
    method:
      'Bake the fish fingers as the packet says. Roll them up in warm tortillas with shredded lettuce, grated carrot and mayonnaise.',
  },
  {
    id: 'eggs',
    name: 'Eggs baked in tomato and beans',
    main: 'Eggs, tinned tomatoes, white beans',
    vegetarian: true,
    uses: { eggs: 2, tomatoes: 0.5, whiteBeans: 0.5, onions: 0.25, garlic: 1, bread: 2 },
    basics: ['oil', 'paprika'],
    method:
      'Fry the onion, garlic and paprika, then simmer with the tomatoes and drained beans for 10 minutes. Crack in the eggs, cover until they are set and serve with toast.',
  },
]

export const MAX_PEOPLE = 8
export const STARTING_PICKS = ['bolognese', 'tacos', 'curry', 'dhal']

const EIGHTHS = ['', '⅛', '¼', '⅜', '½', '⅝', '¾', '⅞']

function formatAmount(amount, unit) {
  if (unit === 'g' || unit === 'ml') {
    return amount >= 1000 ? `${amount / 1000} ${unit === 'g' ? 'kg' : 'L'}` : `${amount} ${unit}`
  }
  const whole = Math.floor(amount)
  const number = `${whole || ''}${EIGHTHS[(amount - whole) * 8]}`
  return unit ? `${number} ${unit[amount > 1 ? 1 : 0]}` : number
}

// Weights go up to the next 50 g or 50 ml. Eggs, onions, cans and the rest go up to a whole one.
function roundUp(amount, unit) {
  const step = unit === 'g' || unit === 'ml' ? 50 : 1
  return Math.ceil(amount / step) * step
}

export const pickedDinners = (ids) => DINNERS.filter(({ id }) => ids.includes(id))

// What one dinner uses, not rounded, for cooking rather than shopping.
export function cookingAmounts(dinner, people) {
  return Object.entries(dinner.uses).map(([item, perPerson]) => {
    const [, name, unit] = ITEMS[item]
    // Drop the can size: "coconut milk, 400 ml (½ can)" reads like 400 ml.
    return { name: name.split(',')[0], amount: formatAmount(perPerson * people, unit) }
  })
}

export function shoppingList(ids, people) {
  const totals = {}
  for (const { uses } of pickedDinners(ids)) {
    for (const [item, perPerson] of Object.entries(uses)) {
      totals[item] = (totals[item] ?? 0) + perPerson * people
    }
  }
  const sections = new Map()
  for (const [item, [section, name, unit]] of Object.entries(ITEMS)) {
    if (!totals[item]) continue
    if (!sections.has(section)) sections.set(section, [])
    sections.get(section).push({ name, amount: formatAmount(roundUp(totals[item], unit), unit) })
  }
  return [...sections].map(([section, items]) => ({ section, items }))
}

export function pantryBasics(ids) {
  const basics = pickedDinners(ids).flatMap((dinner) => dinner.basics)
  return basics.length ? [...new Set(basics), 'salt and pepper'] : []
}

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`

export function listAsText(ids, people) {
  if (!pickedDinners(ids).length) return ''
  return [
    `Shopping list for ${plural(people, 'person', 'people')}`,
    `Dinners: ${pickedDinners(ids)
      .map(({ name }) => name)
      .join(', ')}`,
    ...shoppingList(ids, people).map(({ section, items }) =>
      [section, ...items.map(({ name, amount }) => `- ${name}: ${amount}`)].join('\n'),
    ),
    `Check you have: ${pantryBasics(ids).join(', ')}`,
  ].join('\n\n')
}
