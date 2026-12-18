import { useState } from 'react'
import { Tag, Hl, Pill } from '../components/UI.jsx'
import { SERVICES } from '../data.js'

export default function Quote() {
  const [ref, setRef] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', from: '', to: '', svc: 'LTL', weight: '', pieces: '', notes: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  function submit(e) {
    e.preventDefault()
    setRef('LIRIO-' + Math.floor(1000 + Math.random() * 9000))
  }

  return (
    <main>
      <section className="quote">
        <div className="quote-copy">
          <Tag>Get a quote</Tag>
          <h1>Tell us what is <Hl>moving.</Hl></h1>
          <p>Send the basics and a dispatcher will reply with a rate and a pickup window.</p>
          <dl className="desk">
            <div><dt>Dispatcher</dt><dd><a href="tel:+14149288787">414-928-8787</a></dd></div>
            <div><dt>Service area</dt><dd>All 50 states</dd></div>
          </dl>
        </div>

        <form className="qform" onSubmit={submit}>
          <div className="f full"><label htmlFor="q-name">Name or company</label><input id="q-name" required value={form.name} onChange={set('name')} autoComplete="name" /></div>
          <div className="f"><label htmlFor="q-email">Email</label><input id="q-email" type="email" required value={form.email} onChange={set('email')} autoComplete="email" /></div>
          <div className="f"><label htmlFor="q-phone">Phone</label><input id="q-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></div>
          <div className="f"><label htmlFor="q-from">Pickup ZIP</label><input id="q-from" required inputMode="numeric" maxLength={5} value={form.from} onChange={set('from')} /></div>
          <div className="f"><label htmlFor="q-to">Delivery ZIP</label><input id="q-to" required inputMode="numeric" maxLength={5} value={form.to} onChange={set('to')} /></div>
          <div className="f full">
            <label htmlFor="q-svc">Service</label>
            <select id="q-svc" value={form.svc} onChange={set('svc')}>
              {SERVICES.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}
            </select>
          </div>
          <div className="f"><label htmlFor="q-wt">Weight (lb)</label><input id="q-wt" inputMode="numeric" value={form.weight} onChange={set('weight')} /></div>
          <div className="f"><label htmlFor="q-pc">Pieces</label><input id="q-pc" inputMode="numeric" value={form.pieces} onChange={set('pieces')} /></div>
          <div className="f full"><label htmlFor="q-notes">Notes (stairs, dock hours, install needs)</label><textarea id="q-notes" rows={3} value={form.notes} onChange={set('notes')} /></div>
          <div className="full"><Pill type="submit">Submit request</Pill></div>
          {ref && (
            <div className="receipt receipt-success full" role="status">
              <span className="receipt-check" aria-hidden="true">✓</span>
              <div>
                <b>Quote request sent successfully!</b>
                <p>Confirmation number {ref}. Our team will follow up with your rate and pickup window.</p>
              </div>
            </div>
          )}
        </form>
      </section>
    </main>
  )
}
