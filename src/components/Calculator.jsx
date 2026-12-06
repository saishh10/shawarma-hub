import { useState } from 'react'
import { ArrowRight } from './Icons'
import { Reveal, Num } from './Motion'

const GOALS = [['Stay active', 1.2], ['Build muscle', 1.6], ['Train hard', 2.0]]
const SALAD = 75

export default function Calculator() {
  const [kg, setKg] = useState(70)
  const [g, setG] = useState(1)
  const target = Math.round(kg * GOALS[g][1])
  const pct = Math.min(100, Math.round((SALAD / target) * 100))
  const rest = Math.max(0, target - SALAD)

  return (
    <section id="calc">
      <div className="wrap">
        <h2>How much protein do you need?</h2>
        <p className="sub">Move the slider and see what one Hub salad does for your day.</p>
        <div className="calc">
          <Reveal className="cc">
            <div className="wv">{kg}<small> kg body weight</small></div>
            <input type="range" min="40" max="120" value={kg} onChange={(e) => setKg(+e.target.value)} aria-label="Body weight in kilograms" />
            <div className="goals" role="group" aria-label="Your goal">
              {GOALS.map(([name], i) => (
                <button key={name} type="button" className="tab" aria-pressed={i === g} onClick={() => setG(i)}>{name}</button>
              ))}
            </div>
          </Reveal>
          <Reveal className="cc res" delay={0.12}>
            <p className="rl">Your daily target</p>
            <div className="tg"><Num value={target} /> g</div>
            <div className="bar2" role="img" aria-label={`One salad covers ${pct} percent of your daily target`}><i style={{ width: pct + '%' }} /></div>
            <p className="rt">One Hub salad gives you 75 g, that is <b>{pct}%</b> of your day.{rest > 0 && <> The other {rest} g can come from your other meals.</>}</p>
            <a className="btn fill" href="#gym-plan">Get it delivered daily <ArrowRight /></a>
            <p className="note" style={{ margin: '14px 0 0' }}>A general estimate for healthy adults, not medical advice.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
