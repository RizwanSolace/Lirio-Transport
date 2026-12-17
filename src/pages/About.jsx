import { Pill, Tag, Hl } from '../components/UI.jsx'
import { VALUES, LANES } from '../data.js'

export default function About() {
  return (
    <main>
      <section className="page-hero card-round">
        <img className="hero-art photo-cover" src="./images/about-highway.jpg" alt="White semi truck traveling on a US interstate" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <Tag dark>About lirio</Tag>
          <h1>Five years <Hl>on the road.</Hl></h1>
        </div>
      </section>

      <section className="intro">
        <div className="about-photo-frame">
          <img className="photo-cover" src="./images/delivery-team.jpg" alt="Delivery team handling boxed shipments" loading="lazy" />
          <span className="photo-caption">Freight and delivery from Milwaukee, Wisconsin</span>
        </div>
        <div className="intro-copy">
          <h2>Built in Milwaukee for shippers who want a <Hl>straight answer.</Hl></h2>
          <p>lirio Transportation is a freight and courier company based in Milwaukee, Wisconsin. For five years we have been developing and refining a delivery service that works for residential customers, retailers and businesses alike.</p>
          <p>We guide you through the whole delivery process, answer any question you have, and make sure your cargo and deliveries arrive on time, no matter where they need to go.</p>
          <Pill to="/quote">Get a quote</Pill>
        </div>
      </section>

      <section className="values">
        <div className="values-left">
          <Tag>Standards</Tag>
          <h2>What every load gets.</h2>
        </div>
        <div className="values-grid">
          {VALUES.map((v, i) => (
            <article key={v.title} className={`val ${i === 0 ? 'val-hot' : ''}`}>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="coverage">
        <div className="coverage-image">
          <img className="photo-cover" src="./images/about-forklift.jpg" alt="Forklift at a freight loading dock" loading="lazy" />
          <div className="coverage-location"><span>Home base</span><b>Milwaukee, Wisconsin</b></div>
        </div>
        <div className="coverage-copy">
          <Tag>Service area</Tag>
          <h2>Milwaukee is our <Hl>home base.</Hl></h2>
          <p>We serve local residential and commercial customers, with freight services reaching destinations across the US.</p>
          <div className="coverage-routes">
            <h3>Nearby destinations</h3>
            <div>
              {LANES.slice(1).map(([city, distance]) => (
                <span key={city}><b>{city}</b><small>{distance}</small></span>
              ))}
            </div>
          </div>
          <Pill to="/quote">Plan a shipment</Pill>
        </div>
      </section>
    </main>
  )
}
