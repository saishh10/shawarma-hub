import { useState } from 'react'
import { VARIANTS, TEL, wa } from '../data'

export function CartBar({ count, total, onOpen }) {
  if (!count) return null
  return (
    <button className="bar" onClick={onOpen}>
      <span key={count} className="bump">View order ({count} {count > 1 ? 'items' : 'item'})</span>
      <span>₹{total}</span>
    </button>
  )
}

export function CartSheet({ open, onClose, cart, change, total }) {
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  if (!open) return null

  const lines = Object.entries(cart)
  const message =
    'Hi Shawarma Hub, I want to order for home delivery:\n' +
    lines.map(([k, q]) => `- ${q} x ${VARIANTS[k].n} (Rs ${q * VARIANTS[k].p})`).join('\n') +
    `\nTotal: Rs ${total}\nName: ${name}\nAddress (New Panvel): ${address}`

  return (
    <div className="ov" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-label="Your order">
        <div className="sh">
          <h3>Your order</h3>
          <button className="x" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div>
          {lines.map(([k, q]) => (
            <div className="ln" key={k}>
              <span>{VARIANTS[k].n}</span>
              <span className="qty">
                <button aria-label="Remove one" onClick={() => change(k, -1)}>−</button>
                {q}
                <button aria-label="Add one" onClick={() => change(k, 1)}>+</button>
              </span>
              <span>₹{q * VARIANTS[k].p}</span>
            </div>
          ))}
        </div>
        <p className="tot">Total <b>₹{total}</b></p>
        <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
        <label>Delivery address in New Panvel<textarea rows="2" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" /></label>
        <p className="note">Delivery is only within New Panvel. We confirm any delivery charge when we reply.</p>
        <div className="btns">
          <a className="btn fill" href={wa(message)} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
          <a className="btn" href={TEL}>Call instead</a>
        </div>
      </div>
    </div>
  )
}
