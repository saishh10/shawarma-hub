import { useEffect, useState } from 'react'
import { ArrowRight } from './Icons'
import { Num } from './Motion'
import { PLANS, SALAD_PRICE } from '../data'

function Live() {
  const [open, setOpen] = useState(true)
  useEffect(() => {
    const h = new Date().getHours()
    setOpen(h >= 11 && h < 23)
  }, [])
  return (
    <div className={'live' + (open ? '' : ' off')}>
      <i />
      <span>{open ? 'Open now, until 11 pm' : 'Closed now, opens at 11 am'}</span>
    </div>
  )
}

export default function Hero({ plan, setPlan }) {
  const [days, off] = PLANS[plan]
  const full = SALAD_PRICE * days
  const net = Math.round((full * (100 - off)) / 100)

  return (
    <div className="hero" id="top">
      <div className="wrap">
        <div className="hl">
          <Live />
          <h1>75 g protein.<em>Every single day.</em></h1>
          <p className="lead">One Chicken Protein Salad a day, delivered to your home in New Panvel. Pick a plan, send it on WhatsApp, done.</p>
          <div className="btns">
            <a className="btn fill" href="#gym-plan">See how it works <ArrowRight /></a>
            <a className="btn" href="#menu">Order food</a>
          </div>
        </div>

        <div className="pw">
          <div className="pw-top">
            <div className="mring" aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="84" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="16" />
                <circle className="arc" cx="100" cy="100" r="84" fill="none" stroke="url(#g)" strokeWidth="16" strokeLinecap="round" pathLength="100" />
                <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2b134" /><stop offset="1" stopColor="#ff5a1f" /></linearGradient></defs>
              </svg>
              <b>75 g</b>
            </div>
            <div>
              <h3>Chicken Protein Salad</h3>
              <p>75 g protein in every salad, at your door daily.</p>
            </div>
          </div>
          <div className="pk h" role="group" aria-label="Plan length">
            {PLANS.map(([d, o], i) => (
              <button key={d} type="button" aria-pressed={i === plan} onClick={() => setPlan(i)}>
                <b>{d} days</b><small>{o}% off</small>
              </button>
            ))}
          </div>
          <div className="pw-price">
            <b>₹<Num value={net} /></b> <s>₹{full}</s>
          </div>
          <p className="pw-sub">₹<Num value={Math.round(net / days)} /> a day. You save ₹{full - net}.</p>
          <a className="btn fill" href="#gym-plan" style={{ width: '100%' }}>Start this plan <ArrowRight /></a>
        </div>
      </div>
    </div>
  )
}
