import { Pill, Tag, Hl } from '../components/UI.jsx'
import { VALUES } from '../data.js'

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
          <span className="photo-caption">Freight and delivery across the United States</span>
        </div>
        <div className="intro-copy">
          <h2>Built for shippers who want a <Hl>straight answer.</Hl></h2>
          <p>Lirio Transportation LLC is a freight and courier company serving residential customers, retailers and businesses nationwide. For five years we have been developing and refining a delivery service that works for every shipment.</p>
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
        </div>
        <div className="coverage-copy">
          <Tag>Service area</Tag>
          <h2>Service across <Hl>all 50 states.</Hl></h2>
          <p>Our freight and delivery services are available nationwide. Contact dispatch to plan a shipment wherever it needs to go.</p>
          <a className="phone-contact" href="tel:+14149288787">Dispatcher: 414-928-8787</a>
          <Pill to="/quote">Plan a shipment</Pill>
        </div>
      </section>
    </main>
  )
}
