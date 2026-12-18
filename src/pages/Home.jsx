import { RouteMap, Truck } from '../components/Art.jsx'
import { Pill, Tag, Hl, Accordion } from '../components/UI.jsx'
import { SERVICES, VALUES, STEPS } from '../data.js'

const SHIPMENTS = [
  { id: '#LIRIO-4821', route: 'MKE to CHI', who: 'LTL, 6 pallets', status: 'In transit', time: 'ETA 2:40 PM' },
  { id: '#LIRIO-4822', route: 'MKE to MSN', who: 'Appliance install', status: 'Loading', time: 'ETA 11:15 AM' },
  { id: '#LIRIO-4823', route: 'MKE to GRB', who: 'On demand', status: 'Delivered', time: 'Signed 9:05 AM' },
]
const BARS = [38, 62, 48, 80, 70, 92, 56]

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hero card-round">
        <img className="hero-art photo-cover" src="./images/hero-highway.jpg" alt="White semi truck crossing a sunlit bridge above rolling green hills" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <Tag dark>Nationwide freight service</Tag>
          <h1>Freight that moves <Hl>your business forward.</Hl></h1>
          <div className="row-gap">
            <Pill to="/quote">Request a freight quote</Pill>
            <Pill to="/services" tone="glass">Explore our services</Pill>
          </div>
        </div>
      </section>
      {/* INTRO */}
      <section className="hero-intro">
        <div className="hero-intro-title">
          <span className="eyebrow">Nationwide reach</span>
          <h2>One dependable partner for <Hl>every delivery.</Hl></h2>
        </div>
        <p>From palletized LTL freight and scheduled distribution to urgent courier runs, appliance delivery and furniture assembly, our team serves businesses and households nationwide.</p>
      </section>

      {/* INTRO */}
      <section className="intro">
        <div className="notch-tl intro-art">
          <img className="fill photo-cover" src="./images/warehouse-team.jpg" alt="Warehouse team handling freight" />
          <div className="chart-card">
            <small>Average transit</small>
            <div className="bars">
              {BARS.map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} className={i === 5 ? 'hot' : ''} />
              ))}
            </div>
          </div>
        </div>
        <div className="intro-copy">
          <h2>Every shipment gets <Hl>careful attention.</Hl></h2>
          <p>We coordinate each delivery with clear communication, careful handling and a team that takes responsibility from pickup through delivery.</p>
          <p className="muted">We support local deliveries and freight service to destinations across all 50 states.</p>
          <Pill to="/about">Learn more about us</Pill>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="dark-panel solutions">
        <div className="solutions-left">
          <Tag dark>Smart solutions</Tag>
          <h2>Your needs, our <Hl>solutions.</Hl></h2>
          <Accordion items={SERVICES} />
        </div>
        <div className="notch-tr solutions-art">
          <img className="fill photo-cover" src="./images/home-forklift.jpg" alt="Forklift loading freight for transport" />
          <p className="art-cap">Personalized solutions for consistently reliable outcomes.</p>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat"><b>5<small> years</small></b><span>Delivering for shippers nationwide</span></div>
        <div className="stat"><b>7<small> services</small></b><span>From reefer loads to final-mile delivery</span></div>
        <div className="stat"><b>Same<small> day</small></b><span>On demand courier available</span></div>
      </section>

      {/* VISIBILITY */}
      <section className="vis">
        <div className="vis-head">
          <div>
            <Tag>Visibility</Tag>
            <h2>Know where every load is with <Hl>live updates.</Hl></h2>
          </div>
          <p>Your dispatcher keeps you posted from pickup to proof of delivery.</p>
        </div>
        <div className="dash">
          <div className="dash-list">
            <div className="dash-title">Shipment updates</div>
            {SHIPMENTS.map((s) => (
              <div key={s.id} className="ship">
                <div className="ship-top"><b>{s.id} / {s.route}</b></div>
                <div className="ship-mid"><span className={`chip ${s.status === 'Delivered' ? 'ok' : ''}`}>{s.status}</span><span>{s.who}</span></div>
                <small>{s.time}</small>
              </div>
            ))}
          </div>
          <div className="dash-main">
            <div className="dash-truck">
              <div>
                <Tag>Truck 07</Tag>
                <h3>Box truck, 26 ft</h3>
                <dl>
                  <div><dt>Payload</dt><dd>3,125 lb</dd></div>
                  <div><dt>Load volume</dt><dd>463 in</dd></div>
                  <div><dt>Load length</dt><dd>318 in</dd></div>
                </dl>
              </div>
              <Truck className="dash-truck-art" />
            </div>
            <div className="dash-map">
              <RouteMap className="fill" />
              <span className="map-pill">Route overview</span>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values">
        <div className="values-left">
          <Tag>Our values</Tag>
          <h2>Delivering <Hl>excellence</Hl> through commitment.</h2>
          <p>Every day, our actions are guided by four standards we hold every load to.</p>
          <Pill to="/about" tone="dark">Learn more</Pill>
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

      {/* ONE STOP */}
      <section className="dark-panel onestop">
        <div className="notch-tl onestop-art">
          <RouteMap className="fill" />
          <div className="ship-float">
            <b>#LIRIO-4821</b>
            <span>Pickup: Nationwide</span>
            <span>Delivery: Nationwide</span>
          </div>
        </div>
        <div>
          <Tag dark>Our carrier network</Tag>
          <h2>Your one-stop shop for freight <Hl>excellence.</Hl></h2>
          <p>lirio covers the full chain: pickup, line-haul, final-mile delivery, installation and assembly. One carrier, one point of contact, fewer handoffs, fewer surprises.</p>
          <Pill to="/quote">Get started</Pill>
        </div>
      </section>

      {/* STEPS */}
      <section className="steps">
        <div className="steps-head">
          <Tag>How it works</Tag>
          <h2>Three steps from <Hl>request to delivery.</Hl></h2>
        </div>
        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <article key={s.title} className="step">
              <span className="step-n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta card-round">
        <img className="hero-art photo-cover" src="./images/home-truck-dock.jpg" alt="Two semi trucks hauling freight along a Virginia highway" />
        <div className="hero-shade" />
        <div className="cta-copy">
          <h2>Ready to move your next shipment?</h2>
          <p>Share your shipment details and our team will help you find the right service and provide a quote.</p>
          <Pill to="/quote">Request a quote</Pill>
        </div>
      </section>
    </main>
  )
}
