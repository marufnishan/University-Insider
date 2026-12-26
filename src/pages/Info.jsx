import { Link, useSearchParams } from 'react-router-dom'
import { useStore } from '../store'
import { splitTitle } from '../data/defaults'
import { searchSite } from '../search'
import { CONTACT_ICONS, InquiryForm, PageHead, Photo, QuickLinks, SectionHead, Seo, small } from '../components/ui'
import { SocialLinks, whatsappUrl } from '../components/Layout'

const OBJECTIVE_ICONS = [
  'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
  'M4 10v4h4l8 4V6l-8 4zM19 9.5a4 4 0 0 1 0 5',
  'M6 3h9l4 4v14H6zM9.5 11h6M9.5 15h6',
  'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5',
]
const SERVICES = [
  ['service1', '/countries', 'Compare countries', 'uk'],
  ['service2', '/resources#guides', 'Read the guides', 'students'],
  ['service3', '/visa', 'View visa steps', 'paperwork'],
  ['service4', '/resources#scholarships', 'See scholarships', 'library'],
]

export function About() {
  const { live, data: { settings: s } } = useStore()
  const services = SERVICES.filter(([key]) => s[key])
  return (
    <>
      <Seo title="About Us" description="Our mission, vision, objectives and student guidance services." />
      <PageHead title="About University Insider" text={s.aboutText} image={s.aboutImage} />

      <section className="wrap section about-intro">
        <div className="about-photo"><Photo src={s.aboutPhoto} /></div>
        <div>
          <h2>Our mission</h2>
          <p className="statement">{s.mission}</p>
          <h2>Our vision</h2>
          <p>{s.vision}</p>
        </div>
      </section>

      {s.objectives.length > 0 && <section className="section objectives"><div className="wrap">
        <h2>Our objectives</h2>
        <ul>{s.objectives.map(splitTitle).map(([title, text], n) => (
          <li key={n}>
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d={OBJECTIVE_ICONS[n % OBJECTIVE_ICONS.length]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <h3>{title}</h3><p>{text}</p>
          </li>
        ))}</ul>
      </div></section>}

      {services.length > 0 && <section className="section grey"><div className="wrap">
        <SectionHead title="Our student guidance services" text="Start with the topic you need help with." />
        <div className="grid services">{services.map(([key, to, link, image]) => [key, ...splitTitle(s[key]), to, link, image]).map(([key, title, text, to, link, image]) => (
          <article key={key} className="service">
            <div className="thumb"><img src={small(`/images/${image}.jpg`)} alt="" loading="lazy" /></div>
            <div><h3>{title}</h3><p>{text}</p><Link className="more" to={to}>{link}</Link></div>
          </article>
        ))}</div>
      </div></section>}

      {s.commitment && <section className="commitment"><div className="wrap">
        <h2>Our commitment to international education</h2>
        <p>{s.commitment}</p>
      </div></section>}

      <section className="wrap section">
        <SectionHead title="Our team" text="The people behind University Insider." />
        {live.team.length > 0 ? (
          <div className="grid three">{live.team.map((m) => (
            <article key={m.id} className="member">
              {m.photo ? <img src={m.photo} alt={m.name} loading="lazy" /> : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
              )}
              <h3>{m.name}</h3><p className="field">{m.role}</p>{m.bio && <p>{m.bio}</p>}
            </article>
          ))}</div>
        ) : <p>Team profiles are coming soon.</p>}
        <div className="cta-strip">
          <div><h2>Have a question about studying abroad?</h2><p>Tell us where you would like to go and what you need help with.</p></div>
          <Link className="btn gold" to="/contact">Contact us</Link>
        </div>
      </section>
    </>
  )
}


function ContactRow({ label, href, children }) {
  return (
    <li>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={CONTACT_ICONS[label]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <div><span>{label}</span>{href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{children}</a> : <b>{children}</b>}</div>
    </li>
  )
}

export function Contact() {
  const s = useStore().data.settings
  const [params] = useSearchParams()
  return (
    <>
      <Seo title="Contact Us" description="Contact University Insider or request a consultation." />
      <div className="contact-page">
        <PageHead title="Contact and Consultation" text={s.contactText} image={s.contactImage} />
        <div className="wrap">
          <div className="contact-card">
            <div className="contact-form">
              <h2>Send an inquiry</h2>
              <p>Share a few details so we can point you to the right country, course and next step.</p>
              <InquiryForm destination={params.get('destination') ?? ''} />
            </div>
            <aside className="contact-side">
              <h2>Other ways to reach us</h2>
              <ul className="contact-rows">
                <ContactRow label="WhatsApp" href={s.whatsapp && whatsappUrl(s.whatsapp)}>{s.whatsapp || 'Number to be added'}</ContactRow>
                <ContactRow label="Email" href={`mailto:${s.email}`}>{s.email}</ContactRow>
                <ContactRow label="Phone" href={`tel:${s.phone.replace(/[^+\d]/g, '')}`}>{s.phone}</ContactRow>
                <ContactRow label="Address">{s.address}</ContactRow>
              </ul>
              <h3>Follow us</h3>
              <SocialLinks />
            </aside>
          </div>
        </div>
        <section className="wrap section">
          <h2>Find an answer now</h2>
          <QuickLinks />
        </section>
      </div>
    </>
  )
}

export function Search() {
  const { live } = useStore()
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim()
  const results = searchSite(live, q)
  return (
    <>
      <Seo title={q ? `Search: ${q}` : 'Search'} noindex />
      <PageHead title={q ? `Results for “${q}”` : 'Search'} text={q ? `${results.length} ${results.length === 1 ? 'result' : 'results'} found` : 'Type a word in the search bar above.'} />
      <div className="wrap section">
        {!results.length && <>{q && <p className="notice">Nothing matched. Try a country, a subject or a university name.</p>}<h2 className="gap">Popular pages</h2><QuickLinks /></>}
        {results.length > 0 && <ul className="results">{results.map((r) => <li key={r.type + r.to}><span className="pill">{r.type}</span><div><Link to={r.to}>{r.title}</Link><p>{r.text}</p></div></li>)}</ul>}
      </div>
    </>
  )
}

const LEGAL = { privacy: 'Privacy Policy', terms: 'Terms and Conditions', disclaimer: 'Disclaimer' }

export function Legal({ page }) {
  const text = useStore().data.settings[page]
  const title = LEGAL[page]
  return (
    <>
      <Seo title={title} />
      <PageHead title={title} />
      {/* A line that starts with # is shown as a heading. */}
      <div className="wrap section prose">{text.map((p, n) => (p.startsWith('#') ? <h2 key={n}>{p.replace(/^#+\s*/, '')}</h2> : <p key={n}>{p}</p>))}</div>
    </>
  )
}

export function NotFound() {
  return <><Seo title="Page not found" noindex /><PageHead title="Page not found" text="This page may have moved, or it is not published."><Link className="btn gold gap" to="/">Go to the homepage</Link></PageHead><div className="wrap section"><h2>Popular pages</h2><QuickLinks /></div></>
}
