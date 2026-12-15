// The printable grocery list: supermarket sections in the order most people walk them, each with
// common items. Items are plain names with no brands, and every name appears only once.

export const CATEGORIES = [
  {
    name: 'Fruit and veg',
    items: [
      'Bananas',
      'Apples',
      'Oranges',
      'Lemons',
      'Tomatoes',
      'Lettuce',
      'Cucumber',
      'Capsicum',
      'Carrots',
      'Broccoli',
      'Potatoes',
      'Brown onions',
      'Garlic',
      'Baby spinach',
    ],
  },
  {
    name: 'Bakery',
    items: ['Sliced bread', 'Bread rolls', 'Wraps', 'Crumpets', 'English muffins'],
  },
  {
    name: 'Meat and seafood',
    items: [
      'Chicken breast',
      'Chicken thighs',
      'Beef mince',
      'Sausages',
      'Lamb chops',
      'Bacon',
      'Sliced ham',
      'Salmon fillets',
    ],
  },
  {
    name: 'Dairy and eggs',
    items: ['Milk', 'Eggs', 'Butter', 'Tasty cheese', 'Grated cheese', 'Yoghurt', 'Cream'],
  },
  {
    name: 'Pantry',
    items: [
      'Rice',
      'Pasta',
      'Noodles',
      'Tinned tomatoes',
      'Tinned tuna',
      'Baked beans',
      'Chickpeas',
      'Pasta sauce',
      'Stock',
      'Plain flour',
      'Sugar',
      'Olive oil',
      'Soy sauce',
      'Herbs and spices',
    ],
  },
  {
    name: 'Breakfast and snacks',
    items: [
      'Breakfast cereal',
      'Rolled oats',
      'Peanut butter',
      'Jam',
      'Honey',
      'Crackers',
      'Muesli bars',
      'Biscuits',
      'Nuts',
    ],
  },
  {
    name: 'Frozen',
    items: ['Frozen peas', 'Frozen mixed veg', 'Frozen berries', 'Oven chips', 'Ice cream'],
  },
  {
    name: 'Drinks',
    items: ['Coffee', 'Tea bags', 'Juice', 'Sparkling water'],
  },
  {
    name: 'Household',
    items: [
      'Toilet paper',
      'Paper towel',
      'Dishwashing liquid',
      'Dishwasher tablets',
      'Laundry liquid',
      'Bin bags',
      'Cling wrap',
      'Baking paper',
      'Sponges',
    ],
  },
  {
    name: 'Personal care',
    items: ['Shampoo', 'Conditioner', 'Body wash', 'Toothpaste', 'Deodorant', 'Tissues', 'Sunscreen'],
  },
  {
    name: 'Baby and pet',
    items: ['Nappies', 'Baby wipes', 'Pet food'],
  },
]

// Empty lines under each section of the blank list, for things that aren't printed.
export const BLANK_LINES = 3

// Empty lines at the end of a list of ticked items.
export const EXTRA_LINES = 6

export const ITEM_COUNT = CATEGORIES.reduce((sum, { items }) => sum + items.length, 0)

// What goes on paper. 'blank' is every item with empty lines under each section. 'ticked' is only
// the ticked items, in walking order, then one "Anything else" section of empty lines.
export function printSheet(mode, ticked = []) {
  if (mode === 'blank') {
    return CATEGORIES.map(({ name, items }) => ({ name, items, blanks: BLANK_LINES }))
  }
  const picked = new Set(ticked)
  return [
    ...CATEGORIES.map(({ name, items }) => ({
      name,
      items: items.filter((item) => picked.has(item)),
      blanks: 0,
    })).filter(({ items }) => items.length > 0),
    { name: 'Anything else', items: [], blanks: EXTRA_LINES },
  ]
}
