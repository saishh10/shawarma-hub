import { Reveal } from './Motion'

const STEPS = [
  ['Pick a plan', '15 or 30 days, one salad a day.'],
  ['Send it on WhatsApp', 'Your address and start date. We confirm.'],
  ['Salad at your door', 'Fresh, every day, anywhere in New Panvel.'],
]

export default function HowItWorks() {
  return (
    <section className="how">
      <div className="wrap">
        <div className="hw">
          {STEPS.map(([t, s], i) => (
            <Reveal key={t} delay={i * 0.12} className="hs">
              <span>{i + 1}</span>
              <div><b>{t}</b><p>{s}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
