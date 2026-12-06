import carve from '../assets/carve.webp'
import sub from '../assets/sub.webp'
import fries from '../assets/fries.webp'

import { Reveal } from './Motion'

export default function Gallery() {
  return (
    <section id="gallery" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>Made fresh, every order</h2>
        <p className="sub">Our kitchen at Sector 10, New Panvel.</p>
        <div className="strip3">
          <Reveal as="figure" className="tile"><img src={carve} alt="Chicken being carved from the shawarma spit" loading="lazy" /><figcaption>Carved off the spit</figcaption></Reveal>
          <Reveal as="figure" className="tile" delay={0.1}><img src={sub} alt="Grilled chicken sub with salad" loading="lazy" /><figcaption>Chicken sub</figcaption></Reveal>
          <Reveal as="figure" className="tile" delay={0.2}><img src={fries} alt="Bowl of spicy chicken fries" loading="lazy" /><figcaption>Chicken fries bowl</figcaption></Reveal>
        </div>
      </div>
    </section>
  )
}
