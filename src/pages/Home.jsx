import { Link } from 'react-router-dom'
import { RouteMap, Truck } from '../components/Art.jsx'
import { Pill, Tag, Hl, Accordion, Arrow } from '../components/UI.jsx'
import { SERVICES, VALUES, LANES, STEPS } from '../data.js'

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
        <img className="hero-art photo-cover" src="./images/hero-highway.jpg" alt="White freight truck crossing a bridge above a forested valley at sunset" />
        <div className="hero-shade" />
        <div className="hero-float">
          <Tag>Flexible capacity</Tag>
          <p>From a single pallet to a recurring multi-stop route, we size the truck to the load.</p>
          <Link to="/services" className="mini-go" aria-label="See services"><Arrow /></Link>
        </div>
        <div className="hero-copy">
          <Tag dark>Freight and courier, Milwaukee WI</Tag>
          <h1>Reliable freight, <Hl>delivered on time</Hl> from Milwaukee.</h1>
          <div className="row-gap">
            <Pill to="/quote">Ship with us</Pill>
            <Pill to="/services" tone="glass">Our services</Pill>
          </div>
        </div>
      </section>
      {/* INTRO AND LANES */}
      <section className="hero-intro">
        <div className="hero-intro-title">
          <span className="eyebrow">Milwaukee roots · nationwide reach</span>
          <h2>Freight that moves <Hl>with you.</Hl></h2>
        </div>
        <p>We handle residential and commercial express courier, LTL freight and appliance delivery across the US, with safe handling and a delivery window you can plan around.</p>
        <div className="lanes">
          <p className="eyebrow">Popular lanes from Milwaukee <span>Approximate road miles</span></p>
          <div className="lanes-row">
            {LANES.map(([city, d]) => (
              <div key={city} className="lane">
                <b>{city}</b>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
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
          <h2>Freight demands are tight. We help you <Hl>stay ahead.</Hl></h2>
          <p>From proactive safety measures to straight customer service, lirio Transportation is committed to delivering your cargo and packages safely and on time, as promised.</p>
          <p className="muted">One carrier for pallets, appliances, furniture and urgent same-day runs, based right here in Milwaukee.</p>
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
        <div className="stat"><b>5<small> years</small></b><span>Delivering for Milwaukee shippers</span></div>
        <div className="stat"><b>5<small> services</small></b><span>From LTL to furniture assembly</span></div>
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
            <span>Pickup: Milwaukee, WI</span>
            <span>Delivery: Chicago, IL</span>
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
          <h2>Let lirio be your partner in freight excellence.</h2>
          <p>Tell us what is moving. We will come back with a rate and a pickup window.</p>
          <Pill to="/quote">Get started</Pill>
        </div>
      </section>
    </main>
  )
}
