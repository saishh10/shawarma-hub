import { InstagramIcon } from './Icons'
import { TEL, MAP, INSTAGRAM } from '../data'
import logo from '../assets/logo.webp'
import { Reveal } from './Motion'

export default function Visit() {
  return (
    <section id="visit">
      <div className="wrap">
        <h2>Come hungry</h2>
        <p className="sub">Visit us, call us, or order for delivery.</p>
        <div className="vis">
          <Reveal className="vc">
            <p className="hours"><b>Open daily</b> 11 am to 11 pm</p>
            <address>Om Murari Building, Shop 4,<br />Sector 10, near DAV School,<br />New Panvel 410206</address>
            <a className="tel" href={TEL}>8928686823</a>
            <div className="btns">
              <a className="btn fill" href={TEL}>Call us</a>
              <a className="btn" href={MAP} target="_blank" rel="noopener noreferrer">Get directions</a>
              <a className="btn" href={INSTAGRAM} target="_blank" rel="noopener noreferrer"><InstagramIcon />@shawarma.hub_panvel</a>
            </div>
          </Reveal>
          <Reveal className="vc vlogo" delay={0.12}>
            <img src={logo} alt="Shawarma Hub, good food, good mood" width="260" height="260" loading="lazy" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
