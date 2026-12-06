export const PHONE = '918928686823'
export const TEL = `tel:+${PHONE}`
export const MAP = 'https://maps.app.goo.gl/8Lc18eapPRugwBB36?g_st=ac'
export const INSTAGRAM = 'https://www.instagram.com/shawarma.hub_panvel/'
export const SALAD_PRICE = 160
// [days, discount %]  (discounts are a proposal, confirm with the client)
export const PLANS = [[15, 10], [30, 15]]

export const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`

// [name, description, isVeg, price] or [name, description, isVeg, halfPrice, fullPrice]
const RAW = [
  ['Shawarma', '🌯', [
    ['Regular chicken shawarma', 'The classic chicken wrap.', 0, 80],
    ['Special chicken shawarma', 'A fuller wrap than the regular.', 0, 90],
    ['Special cheese chicken shawarma', 'Special shawarma with melted cheese.', 0, 120],
    ['Double chicken shawarma', 'Twice the chicken in one wrap.', 0, 120],
    ['Crispy chicken shawarma', 'Crunchy chicken in a wrap.', 0, 130],
    ['Shawarma pav', 'Shawarma filling in soft pav.', 0, 50],
  ]],
  ['Hub specials', '⭐', [
    ['Chicken salad', 'Shawarma chicken on fresh salad.', 0, 120],
    ['Chicken sub', 'Our own chicken sub.', 0, 130],
    ['Chicken protein salad (75 g protein)', 'High protein, no bread.', 0, 160],
  ]],
  ['Platters', '🍽️', [
    ['Shawarma chicken platter', 'Shawarma chicken as a full plate.', 0, 140],
    ['Shawarma cheese chicken platter', 'The platter with cheese.', 0, 160],
  ]],
  ['Momos', '🥟', [
    ['Veg steam momo', 'Soft steamed momos.', 1, 50, 90],
    ['Veg fried momo', 'Crisp fried momos.', 1, 70, 110],
    ['Chicken steam momo', 'Soft steamed momos.', 0, 60, 100],
    ['Chicken fried momo', 'Crisp fried momos.', 0, 80, 120],
    ['Veg kurkure momo', 'Extra crunchy coating.', 1, 80, 120],
    ['Chicken kurkure momo', 'Extra crunchy coating.', 0, 100, 140],
  ]],
  ['Sandwich & burgers', '🍔', [
    ['Veg mayo grilled sandwich', 'Grilled with mayo and veggies.', 1, 80],
    ['Chicken sandwich', 'Grilled chicken sandwich.', 0, 90],
    ['Chicken cheese sandwich', 'Chicken sandwich with cheese.', 0, 100],
    ['Veg burger', 'Veg patty burger.', 1, 70],
    ['Chicken burger', 'Chicken burger.', 0, 80],
    ['Fried chicken burger', 'Fried chicken burger.', 0, 100],
  ]],
  ['Snacks', '🍟', [
    ['Veg nuggets (6 pcs)', 'Six crisp nuggets.', 1, 70],
    ['Chicken nuggets (6 pcs)', 'Six crisp nuggets.', 0, 80],
    ['Salted fries', 'Classic salted fries.', 1, 60],
    ['Peri peri fries', 'Spicy and zesty.', 1, 70],
    ['Chicken fries bowl', 'Fries topped with chicken.', 0, 130],
  ]],
]

const iconFor = (name, fallback) => {
  const n = name.toLowerCase()
  if (n.includes('sandwich')) return '🥪'
  if (n.includes('sub')) return '🥖'
  if (n.includes('salad')) return '🥗'
  if (n.includes('nugget')) return '🍗'
  return fallback
}

export const CATEGORIES = RAW.map(([name, emoji, items], ci) => ({
  name,
  items: items.map(([n, d, v, p1, p2], ri) => ({
    id: `i${ci}_${ri}`,
    n,
    d,
    v: !!v,
    ic: iconFor(n, emoji),
    opts: p2 ? [['Half', p1], ['Full', p2]] : [['', p1]],
  })),
}))

// cart key = `${itemId}-${optionIndex}`
export const VARIANTS = {}
CATEGORIES.forEach((c) => c.items.forEach((it) => it.opts.forEach(([label, p], j) => {
  VARIANTS[`${it.id}-${j}`] = { n: it.n + (label ? ` (${label.toLowerCase()})` : ''), p }
})))
