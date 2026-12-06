import { useEffect, useRef, useState } from 'react'

// Fades and lifts its children in the first time they scroll into view.
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setOn(true); return }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); obs.disconnect() }
    }, { threshold: 0.15 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`rv ${on ? 'in' : ''} ${className}`} style={{ '--d': delay + 's' }} {...rest}>
      {children}
    </Tag>
  )
}

// Counts smoothly from the previous number to the new one.
export function Num({ value }) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value); from.current = value; return
    }
    let raf, start
    const a = from.current
    const step = (t) => {
      if (start === undefined) start = t
      const p = Math.min(1, (t - start) / 600)
      const cur = Math.round(a + (value - a) * (1 - Math.pow(1 - p, 3)))
      setShown(cur); from.current = cur
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return shown.toLocaleString('en-IN')
}
