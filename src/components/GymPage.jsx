import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight } from './Icons'
import { PLANS, SALAD_PRICE, wa } from '../data'
import { Num } from './Motion'

const price = (days, off) => Math.round(SALAD_PRICE * days * (100 - off) / 100)

const tomorrow = () => {
  const d = new Date(Date.now() + 864e5)
  const z = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`
}

export default function GymPage({ pi, setPi }) {
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [date, setDate] = useState(tomorrow)
  const [time, setTime] = useState('12 pm (afternoon)')

  const [days, off] = PLANS[pi]
  const full = SALAD_PRICE * days
  const net = price(days, off)

  const link = useMemo(() => wa(
    `Hi Shawarma Hub, I want the Protein Salad Plan:\nPlan: ${days} days, Rs ${net} (${off}% off)\nStart date: ${date}\nDelivery time: ${time}\nName: ${name}\nAddress (New Panvel): ${address}`,
  ), [days, net, off, date, time, name, address])

  return (
    <main>
      <div className="wrap">
        <a className="back" href="#top"><ArrowLeft /> Back to home</a>

        <div className="gh">
          <div>
            <h1>Protein goals,<em>sorted.</em></h1>
            <p className="lead">One Chicken Protein Salad with 75 g of protein, delivered to your home in New Panvel every day.</p>
            <button className="btn fill" onClick={() => document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' })}>
              Pick your plan <ArrowRight />
            </button>
          </div>
          <div className="n">75 g<small>protein per salad</small></div>
        </div>

        <div className="feat">
          <div><b>75 g protein in every salad</b><span>Made for people who track their protein.</span></div>
          <div><b>At your door, daily</b><span>Delivered to your home anywhere in New Panvel.</span></div>
          <div><b>Longer plan, lower price</b><span>A single salad is ₹{SALAD_PRICE}. The plans cost less per day.</span></div>
        </div>

        <h2>How it works</h2>
        <ol className="steps">
          <li><b>Pick a plan</b><span>Choose 15 or 30 days.</span></li>
          <li><b>Send your details</b><span>Name, address and start date go to us on WhatsApp.</span></li>
          <li><b>We confirm</b><span>We reply with payment and delivery details.</span></li>
          <li><b>Salad arrives</b><span>From your start date, one salad a day.</span></li>
        </ol>

        <h2 id="join">Pick your plan</h2>
        <div className="buy">
          <div>
            <div className="pk" role="group" aria-label="Plan length">
              {PLANS.map(([d, o], i) => (
                <button key={d} type="button" aria-pressed={i === pi} onClick={() => setPi(i)}>
                  <b>{d} days</b>
                  <small>{o}% off, ₹{Math.round(price(d, o) / d)} a day</small>
                </button>
              ))}
            </div>
            <p className="sum">
              <s>₹{full}</s> <b>₹<Num value={net} /></b>
              <small>₹{Math.round(net / days)} per day. You save ₹{full - net}.</small>
            </p>
          </div>
          <div>
            <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label>Delivery address in New Panvel<textarea rows="2" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" /></label>
            <div className="two">
              <label>Start date<input type="date" value={date} min={tomorrow()} onChange={(e) => setDate(e.target.value)} /></label>
              <label>Delivery time
                <select value={time} onChange={(e) => setTime(e.target.value)}>
                  <option>12 pm (afternoon)</option><option>Evening</option><option>Dinner</option>
                </select>
              </label>
            </div>
            <a className="btn fill" href={link} target="_blank" rel="noopener noreferrer" style={{ width: '100%' }}>Start my plan on WhatsApp</a>
            <p className="note" style={{ margin: '10px 0 0' }}>We confirm payment and delivery details with you on WhatsApp.</p>
          </div>
        </div>

        <h2>Questions</h2>
        <details><summary>Where do you deliver?</summary><p>Only within New Panvel, to your home.</p></details>
        <details><summary>What is in the salad?</summary><p>Our Chicken Protein Salad, made with 75 g of protein. You can see it on the menu too.</p></details>
        <details><summary>How do I pay?</summary><p>Send your plan on WhatsApp and we will confirm payment and delivery details with you there.</p></details>
        <details><summary>Can I pause or skip a day?</summary><p>Ask us on WhatsApp before you start and we will tell you what works.</p></details>
      </div>
    </main>
  )
}
