import { listAsText } from './dinners.js'

// The grocery list for one person: four dinners, each cooked for two serves, chosen so the packs
// get used up. Bolognese and noodles split one 500 g pack of mince, and the curry and dhal share
// one can of coconut milk.
export const FOR_ONE_DINNERS = ['bolognese', 'curry', 'dhal', 'noodles']
export const SERVES = 2

// What to do each day. `cook` is a dinner id from dinners.js.
export const FOR_ONE_WEEK = [
  { day: 'Day 1', cook: 'bolognese', note: 'Shop, then freeze half the mince before you cook.' },
  { day: 'Day 2', eat: 'bolognese', note: 'The second serve, from the fridge.' },
  { day: 'Day 3', cook: 'curry' },
  { day: 'Day 4', eat: 'curry', note: 'The second serve.' },
  { day: 'Day 5', cook: 'dhal' },
  { day: 'Day 6', eat: 'dhal', note: 'Move the frozen mince to the fridge tonight.' },
  { day: 'Day 7', cook: 'noodles', note: 'Keep the second serve for lunch on day 8.' },
]

export function forOneListText() {
  return listAsText(FOR_ONE_DINNERS, SERVES).replace(
    /^Shopping list for 2 people/,
    'Shopping list for one person: 4 dinners, 2 serves each',
  )
}
