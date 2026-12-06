import { useEffect, useMemo, useState } from 'react'
import { CATEGORIES } from '../data'

function Card({ item, cart, change }) {
  const [size, setSize] = useState(0)
  const id = `${item.id}-${size}`
  const qty = cart[id] || 0
  return (
    <article className="card" id={item.id}>
      <div className="ic" aria-hidden="true">{item.ic}</div>
      <div className="ci">
        <h4><span className={'dot' + (item.v ? '' : ' nv')} title={item.v ? 'Veg' : 'Non-veg'} />{item.n}</h4>
        <p className="ds">{item.d}</p>
        {item.opts.length > 1 && (
          <div className="seg" role="group" aria-label="Portion">
            {item.opts.map(([label], j) => {
              const n = cart[`${item.id}-${j}`]
              return (
                <button key={label} type="button" aria-pressed={j === size} onClick={() => setSize(j)}>
                  {label}{n ? <i>{n}</i> : null}
                </button>
              )
            })}
          </div>
        )}
      </div>
      <div className="ca">
        <div className="pr">₹{item.opts[size][1]}</div>
        {qty ? (
          <span className="qty">
            <button aria-label="Remove one" onClick={() => change(id, -1)}>−</button>
            {qty}
            <button aria-label="Add one" onClick={() => change(id, 1)}>+</button>
          </span>
        ) : (
          <button className="add" onClick={() => change(id, 1)}>Add</button>
        )}
      </div>
    </article>
  )
}

export default function Menu({ cart, change }) {
  const [query, setQuery] = useState('')
  const [veg, setVeg] = useState(false)
  const [active, setActive] = useState(0)

  const groups = useMemo(() => {
    const q = query.toLowerCase().trim()
    return CATEGORIES.map((c) => ({
      ...c,
      items: c.items.filter((i) => (!veg || i.v) && (!q || i.n.toLowerCase().includes(q))),
    }))
  }, [query, veg])

  // highlight the chip of the category currently on screen
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(+e.target.dataset.ci)),
      { rootMargin: '-130px 0px -75% 0px' },
    )
    document.querySelectorAll('.cat').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [groups])

  const hasAny = groups.some((g) => g.items.length)

  return (
    <section id="menu" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>The menu</h2>
        <p className="sub">Tap Add on what you like. We deliver at home anywhere in New Panvel.</p>
        <div className="tools">
          <input type="search" placeholder="Search the menu" aria-label="Search the menu" value={query} onChange={(e) => setQuery(e.target.value)} />
          <button type="button" className="tab" aria-pressed={veg} onClick={() => setVeg((v) => !v)}>Veg only</button>
        </div>
        <div className="chips">
          {CATEGORIES.map((c, ci) => (
            <button key={c.name} type="button" className={'tab' + (active === ci ? ' on' : '')}
              onClick={() => document.getElementById('c' + ci)?.scrollIntoView({ behavior: 'smooth' })}>
              {c.name}
            </button>
          ))}
        </div>
        {hasAny ? groups.map((g, ci) => g.items.length > 0 && (
          <div key={g.name}>
            <h3 className="cat" id={'c' + ci} data-ci={ci}>{g.name}</h3>
            <div className="grid">
              {g.items.map((it) => <Card key={it.id} item={it} cart={cart} change={change} />)}
            </div>
          </div>
        )) : <p className="sub" style={{ marginTop: 20 }}>Nothing matches. Try another word.</p>}
      </div>
    </section>
  )
}
