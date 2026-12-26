import { Link, useSearchParams } from 'react-router-dom'
import { useStore } from '../store'
import { InquiryForm, PageHead, SectionHead, Seo } from '../components/ui'
import { SocialLinks, whatsappUrl } from '../components/Layout'

const OBJECTIVES = [
  ['Explore', 'Help students explore study destinations and universities.', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z'],
  ['Announce', 'Share embassy and visa announcements clearly.', 'M4 10v4h4l8 4V6l-8 4zM19 9.5a4 4 0 0 1 0 5'],
  ['Explain', 'Explain admission requirements in plain language.', 'M6 3h9l4 4v14H6zM9.5 11h6M9.5 15h6'],
  ['Celebrate', 'Highlight global research and academic achievement.', 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5'],
]
const SERVICES = [
  ['Choosing a destination and course', 'Compare countries by cost, course length and intakes.', '/countries', 'Compare countries', 'uk'],
  ['Preparing application documents', 'Learn what admissions teams look for.', '/resources#guides', 'Read the guides', 'students'],
  ['Understanding student visa steps', 'See what each destination usually asks for.', '/visa', 'View visa steps', 'paperwork'],
  ['Finding scholarship opportunities', 'Check funding options and closing dates.', '/resources#scholarships', 'See scholarships', 'library'],
]

export function About() {
  const { live } = useStore()
  return (
    <>
      <Seo title="About Us" description="Our mission, vision, objectives and student guidance services." />
      <PageHead title="About University Insider" text="An international education platform for students planning to study abroad." image="/images/campus-1.jpg" />

      <section className="wrap section about-intro">
        <img src="/images/friends.jpg" alt="Five students sitting together outdoors" />
        <div>
          <h2>Our mission</h2>
          <p className="statement">To give students informative, reliable and up-to-date resources about studying abroad, all in one place.</p>
          <h2>Our vision</h2>
          <p>To become a trusted platform for students who are planning to pursue higher education abroad.</p>
        </div>
      </section>

      <section className="section objectives"><div className="wrap">
        <h2>Our objectives</h2>
        <ul>{OBJECTIVES.map(([title, text, d]) => (
          <li key={title}>
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <h3>{title}</h3><p>{text}</p>
          </li>
        ))}</ul>
      </div></section>

      <section className="section grey"><div className="wrap">
        <SectionHead title="Our student guidance services" text="Start with the topic you need help with." />
        <div className="grid services">{SERVICES.map(([title, text, to, link, image]) => (
          <article key={title} className="service">
            <div className="thumb"><img src={`/images/${image}.jpg`} alt="" loading="lazy" /></div>
            <div><h3>{title}</h3><p>{text}</p><Link className="more" to={to}>{link}</Link></div>
          </article>
        ))}</div>
      </div></section>

      <section className="commitment"><div className="wrap">
        <h2>Our commitment to international education</h2>
        <p>We believe that access to clear information should not depend on where a student comes from. We aim to point readers to official sources so they can make confident decisions.</p>
      </div></section>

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
        <div className="about-cta">
          <div><h2>Have a question about studying abroad?</h2><p>Tell us where you would like to go and what you need help with.</p></div>
          <Link className="btn gold" to="/contact">Contact us</Link>
        </div>
      </section>
    </>
  )
}

const ICONS = {
  WhatsApp: 'M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3zM8.5 10.5h7M8.5 13.5h4.5',
  Email: 'M3 6h18v12H3zM3 7l9 6 9-6',
  Phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z',
  Address: 'M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
}

function ContactRow({ label, href, children }) {
  return (
    <li>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={ICONS[label]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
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
        <PageHead title="Contact and Consultation" text="Send us your question and tell us where you would like to study." image="/images/students.jpg" />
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
          <div className="grid three quick">
            <Link to="/visa"><b>Student visa requirements</b><span>See what each destination usually asks for.</span></Link>
            <Link to="/universities"><b>University directory</b><span>Filter by country, subject, fee and intake.</span></Link>
            <Link to="/resources#scholarships"><b>Scholarships and deadlines</b><span>Check what is open and when it closes.</span></Link>
          </div>
        </section>
      </div>
    </>
  )
}

export function Search() {
  const { live } = useStore()
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim()
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const find = (type, list, path, title, fields) => words.length ? list
    .filter((i) => { const text = fields.map((f) => [i[f]].flat().join(' ')).join(' ').toLowerCase(); return words.every((w) => text.includes(w)) })
    .map((i) => ({ type, title: i[title], text: i.excerpt ?? i.intro ?? i.bio ?? i.description ?? i.city, to: path + i.id })) : []
  const results = [
    ...find('Country', live.countries, '/countries/', 'name', ['name', 'intro', 'overview', 'programmes']),
    ...find('University', live.universities, '/universities/', 'name', ['name', 'city', 'subjects', 'programmes', 'country']),
    ...find('News', live.news, '/news/', 'title', ['title', 'excerpt', 'category', 'country']),
    ...find('Scholarship', live.scholarships, '/resources#', 'title', ['title', 'description', 'country', 'level']),
    ...find('Guide', live.guides, '/guides/', 'title', ['title', 'excerpt', 'topic', 'body']),
    ...find('Academic', live.profiles, '/spotlight/', 'name', ['name', 'university', 'field', 'bio']),
  ]
  return (
    <>
      <Seo title={q ? `Search: ${q}` : 'Search'} />
      <PageHead title={q ? `Results for “${q}”` : 'Search'} text={q ? `${results.length} found` : 'Type a word in the search bar above.'} />
      <div className="wrap section">
        {q && !results.length && <p className="notice">Nothing matched. Try a country, a subject or a university name.</p>}
        <ul className="results">{results.map((r) => <li key={r.type + r.to}><span className="pill">{r.type}</span><div><Link to={r.to}>{r.title}</Link><p>{r.text}</p></div></li>)}</ul>
      </div>
    </>
  )
}

const LEGAL = {
  privacy: ['Privacy Policy', ['This is placeholder text. Replace it with a policy reviewed for the countries you operate in.', 'The final policy should explain what the contact and newsletter forms collect, why, how long it is kept, who can see it, and how analytics cookies are used.']],
  terms: ['Terms and Conditions', ['This is placeholder text. Replace it with your reviewed terms.', 'The final terms should cover acceptable use, ownership of content, links to other websites and limits of responsibility.']],
  disclaimer: ['Disclaimer', ['University Insider provides general information only. It is not an embassy, immigration authority or university, and nothing here is legal or immigration advice.', 'Requirements, fees and deadlines can change without notice. Always confirm details with the official source before applying or paying.', 'The universities, academics, scholarships and news in this preview are fictional samples.']],
}

export function Legal({ page }) {
  const [title, text] = LEGAL[page]
  return <><Seo title={title} /><PageHead title={title} /><div className="wrap section prose">{text.map((p) => <p key={p}>{p}</p>)}</div></>
}

export function NotFound() {
  return <><Seo title="Page not found" /><PageHead title="Page not found" text="This page may have moved, or it is not published." /><div className="wrap section"><Link className="btn" to="/">Go to the homepage</Link></div></>
}
