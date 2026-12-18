import { Pill, Tag, Hl } from '../components/UI.jsx'
import { SERVICES } from '../data.js'

export default function Services() {
  return (
    <main>
      <section className="page-hero card-round service-page-hero">
        <div className="hero-shade" />
        <div className="hero-copy">
          <Tag dark>Services</Tag>
          <h1>Seven services, <Hl>one carrier.</Hl></h1>
        </div>
      </section>

      <section className="svc-grid">
        {SERVICES.map((s) => (
          <article key={s.code} className="svc">
            <img
              className="svc-photo photo-cover"
              src={{ LTL: './images/service-ltl.jpg', RFR: './images/freight-truck.jpg', FTL: './images/service-national.jpg', APP: './images/service-appliances.jpg', NDS: './images/service-national.jpg', ODD: './images/service-courier.jpg', FAS: './images/service-furniture.jpg' }[s.code]}
              alt={`${s.name} logistics`}
              loading="lazy"
            />
            <div className="svc-top">
              <span className="svc-code">{s.code}</span>
              <Tag>Service</Tag>
            </div>
            <h2>{s.name}</h2>
            <p>{s.long}</p>
            <ul>
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </article>
        ))}
        <article className="svc svc-cta">
          <h2>Not sure which fits?</h2>
          <p>Describe the load and we will point you to the right service.</p>
          <Pill to="/quote">Get a quote</Pill>
        </article>
      </section>
    </main>
  )
}
