import { useCallback, useEffect, useRef, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Calculator from './components/Calculator'
import HowItWorks from './components/HowItWorks'
import Menu from './components/Menu'
import Visit from './components/Visit'
import GymPage from './components/GymPage'
import { CartBar, CartSheet } from './components/Cart'
import { VARIANTS, INSTAGRAM } from './data'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [cart, setCart] = useState({})
  const [plan, setPlan] = useState(1)
  const prog = useRef(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  // tiny hash router: "#gym-plan" is the plan page, everything else is the home page
  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (hash === '#gym-plan') { window.scrollTo(0, 0); return }
    const id = hash.slice(1)
    const el = id && document.getElementById(id)
    if (el) el.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash])

  // solid strip behind the floating navbar once the page scrolls
  useEffect(() => {
    const onScroll = () => {
      document.body.classList.toggle('sc', window.scrollY > 20)
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (prog.current) prog.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const change = useCallback((id, d) => setCart((c) => {
    const n = (c[id] || 0) + d
    const next = { ...c }
    if (n <= 0) delete next[id]; else next[id] = n
    return next
  }), [])

  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = Object.entries(cart).reduce((a, [k, q]) => a + q * VARIANTS[k].p, 0)

  useEffect(() => { if (!count) setSheetOpen(false) }, [count])

  return (
    <>
      <div className="prog" ref={prog} />
      <Nav />
      <div key={hash === '#gym-plan' ? 'g' : 'h'} className="pg">
      {hash === '#gym-plan' ? <GymPage pi={plan} setPi={setPlan} /> : (
        <main>
          <Hero plan={plan} setPlan={setPlan} />
          <HowItWorks />
          <Calculator />
          <Gallery />
          <Menu cart={cart} change={change} />
          <Visit />
        </main>
      )}
      </div>
      <footer>
        <div className="wrap">© 2026 Shawarma Hub, New Panvel. <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Follow us on Instagram</a></div>
      </footer>
      {!count && (
        <div className="dock">
          <a className="btn fill" href="#gym-plan">Gym plan</a>
          <a className="btn" href="#menu">Menu</a>
        </div>
      )}
      <CartBar count={count} total={total} onOpen={() => setSheetOpen(true)} />
      <CartSheet open={sheetOpen} onClose={() => setSheetOpen(false)} cart={cart} change={change} total={total} />
    </>
  )
}
