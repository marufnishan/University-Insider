import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../store'
import { LEVELS } from '../data/seed'

// Built-in photographs have an 800px version in /images/sm for cards. Uploaded images are used as they are.
const SMALL = new Set(['books', 'campus-1', 'campus-2', 'campus-3', 'canada', 'columns', 'friends', 'germany', 'hungary', 'italy', 'lecture', 'library', 'malaysia', 'paperwork', 'students', 'uk'])
export const small = (src) => {
  const name = /^\/images\/([\w-]+)\.jpg$/.exec(src)?.[1]
  return SMALL.has(name) ? `/images/sm/${name}.webp` : src
}

// "the United Kingdom", but "Canada"
export const withArticle = (name) => (/^(United |Netherlands|Philippines|Maldives|Czech Republic)/.test(name) ? `the ${name}` : name)

export const formatDate = (d) => {
  if (!d) return ''
  const date = new Date(`${d}T00:00:00`)
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
export const formatFee = (fee) => (typeof fee === 'number' ? `US$${fee.toLocaleString('en-US')} per year` : 'Contact university')

const DESCRIPTION = 'Explore universities, international student updates and study abroad opportunities from one trusted platform.'

const setTag = (selector, create, attr, value) => {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(create[0])
    el.setAttribute(create[1], create[2])
    document.head.append(el)
  }
  el.setAttribute(attr, value)
}
const setMeta = (key, name, value) => setTag(`meta[${key}="${name}"]`, ['meta', key, name], 'content', value)

export function Seo({ title, description = DESCRIPTION, image, noindex }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const full = title ? `${title} | University Insider` : 'University Insider | Your Gateway to Global Education'
    const url = window.location.origin + pathname
    document.title = full
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow')
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', new URL(image && !image.startsWith('data:') ? image : '/images/graduation.jpg', window.location.origin).href)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setTag('link[rel="canonical"]', ['link', 'rel', 'canonical'], 'href', url)
  }, [title, description, image, noindex, pathname])
  return null
}

export function QuickLinks() {
  return (
    <div className="grid three quick">
      <Link to="/visa"><b>Student visa requirements</b><span>See what each destination usually asks for.</span></Link>
      <Link to="/universities"><b>University directory</b><span>Filter by country, subject, fee and intake.</span></Link>
      <Link to="/resources#scholarships"><b>Scholarships and deadlines</b><span>Check what is open and when it closes.</span></Link>
    </div>
  )
}

// A photo, or a plain branded panel when none has been uploaded.
export const Photo = ({ src }) => (src ? <img src={src} alt="" loading="lazy" /> : <span className="no-photo" />)

export function PageHead({ title, text, image, flag, children }) {
  return (
    <section className={image ? 'page-head has-image' : 'page-head'} style={image ? { backgroundImage: `linear-gradient(90deg, rgba(20,43,73,.92), rgba(20,43,73,.35)), url("${image}")` } : undefined}>
      <div className="wrap">
        {flag && <img src={flag} alt="" className="flag large" />}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {children}
      </div>
    </section>
  )
}

export function SectionHead({ title, text, to, link }) {
  return (
    <div className="section-head">
      <div><h2>{title}</h2>{text && <p>{text}</p>}</div>
      {to && <Link to={to}>{link}</Link>}
    </div>
  )
}

export const List = ({ items, ordered }) => {
  const Tag = ordered ? 'ol' : 'ul'
  return <Tag className={ordered ? 'steps' : 'checks'}>{items.map((i, n) => <li key={n}>{i}</li>)}</Tag>
}

export function NewsCard({ item, lead, wide }) {
  const { countryName } = useStore()
  return (
    <article className={lead ? 'news-card lead' : wide ? 'news-card wide' : 'news-card'}>
      <div className="thumb"><Photo src={lead ? item.image : small(item.image)} /></div>
      <div>
        <p className="tag">{item.category}</p>
        <h3><Link to={`/news/${item.id}`}>{item.title}</Link></h3>
        <p className="meta">{countryName(item.country)}, <time dateTime={item.date}>{formatDate(item.date)}</time></p>
        <p>{item.excerpt}</p>
        <Link className="more" to={`/news/${item.id}`}>Read more<span className="sr">: {item.title}</span></Link>
      </div>
    </article>
  )
}

export function CountryCard({ c }) {
  return (
    <article className="country-card">
      <Photo src={small(c.image)} />
      <div>
        <h3>{c.flag && <img src={c.flag} alt="" className="flag" />}{c.name}</h3>
        <p>{c.intro}</p>
        <Link className="btn light" to={`/countries/${c.id}`}>Explore Country<span className="sr">: {c.name}</span></Link>
      </div>
    </article>
  )
}

const initials = (name) => name.replace(/^(Prof\.?|Dr\.?)\s+/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

export const Emblem = ({ src, name, round }) =>
  src ? <img className={round ? 'emblem round' : 'emblem'} src={src} alt={name} /> : <span className={round ? 'emblem round' : 'emblem'} aria-hidden="true">{initials(name)}</span>

export function UniversityCard({ u }) {
  const { countryName } = useStore()
  return (
    <article className="uni-card">
      <div className="thumb cover">
        <Photo src={small(u.image)} />
        {u.ranking && <span className="rank">World ranking #{u.ranking}</span>}
      </div>
      <div className="uni-body">
        <Emblem src={u.logo} name={u.name} />
        <h3><Link to={`/universities/${u.id}`}>{u.name}</Link></h3>
        <p className="meta">{u.city}, {countryName(u.country)}</p>
        <ul className="levels" aria-label="Degree levels">{u.levels.map((l) => <li key={l}>{l}</li>)}</ul>
        <div className="uni-foot">
          <p><span>Tuition fee</span><b>{formatFee(u.fee)}</b></p>
          <Link className="btn" to={`/universities/${u.id}`}>View University<span className="sr">: {u.name}</span></Link>
        </div>
      </div>
    </article>
  )
}

export function GuideCard({ g }) {
  return (
    <article className="guide-card">
      <div className="thumb"><Photo src={small(g.image)} /></div>
      <p className="tag">{g.topic}</p>
      <h3><Link to={`/guides/${g.id}`}>{g.title}</Link></h3>
      <p>{g.excerpt}</p>
      <Link className="more" to={`/guides/${g.id}`}>Read guide<span className="sr">: {g.title}</span></Link>
    </article>
  )
}

export function Deadlines({ limit }) {
  const { live, countryName } = useStore()
  const now = new Date()
  const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
  const rows = [
    ...live.universities.map((u) => ({ id: u.id, date: u.deadline, title: u.name, type: 'Admission', country: u.country, to: `/universities/${u.id}` })),
    ...live.scholarships.map((s) => ({ id: s.id, date: s.deadline, title: s.title, type: 'Scholarship', country: s.country, to: `/resources#${s.id}` })),
  ].filter((r) => r.date && r.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit)
  if (!rows.length) return <p>No upcoming deadlines at the moment.</p>
  return (
    <ul className="deadlines">
      {rows.map((r) => {
        const d = new Date(`${r.date}T00:00:00`)
        const days = Math.round((d - new Date(`${today}T00:00:00`)) / 864e5)
        return (
          <li key={r.type + r.id}>
            <time dateTime={r.date}><b>{d.getDate()}</b>{d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</time>
            <div><Link to={r.to}>{r.title}</Link><p>{countryName(r.country)}</p></div>
            <div className="due">
              <span className={r.type === 'Scholarship' ? 'pill gold' : 'pill'}>{r.type}</span>
              <span className={days <= 30 ? 'soon' : undefined}>{days === 0 ? 'Closes today' : days === 1 ? '1 day left' : `${days} days left`}</span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function Share({ title }) {
  const [copied, setCopied] = useState('')
  const url = encodeURIComponent(window.location.href)
  const text = encodeURIComponent(title)
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied('Link copied') } catch { setCopied('Copy failed') }
  }
  return (
    <div className="share">
      <strong>Share</strong>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noreferrer">Facebook</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href={`https://wa.me/?text=${text}%20${url}`} target="_blank" rel="noreferrer">WhatsApp</a>
      <button onClick={copy}>Copy link</button><span role="status">{copied}</span>
    </div>
  )
}

export function InquiryForm({ destination = '' }) {
  const { live, sendInquiry } = useStore()
  const [state, setState] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    if (state === 'busy') return
    const form = e.currentTarget
    const values = Object.fromEntries(new FormData(form))
    setState('busy')
    const ok = await sendInquiry(values)
    if (ok) form.reset()
    setState(ok ? 'ok' : 'error')
  }
  return (
    <form className="form inquiry" onSubmit={submit}>
      <label className="full">Full name<input name="name" required maxLength="200" autoComplete="name" /></label>
      <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
      <label>Phone number<input name="phone" type="tel" required maxLength="50" autoComplete="tel" /></label>
      <label>Preferred study destination
        <select name="destination" required defaultValue={destination}>
          <option value="">Select a country</option>
          {live.countries.map((c) => <option key={c.id}>{c.name}</option>)}
          <option>Not sure yet</option>
        </select>
      </label>
      <label>Intended degree level
        <select name="level" required defaultValue=""><option value="">Select a level</option>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select>
      </label>
      <label className="full">Message or inquiry<textarea name="message" rows="4" required maxLength="5000" /></label>
      <div className="full">
        <button className="btn" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : 'Send inquiry'}</button>
        <p role="status" className="form-note">
          {state === 'ok' && 'Thank you. Your inquiry has been sent.'}
          {state === 'error' && 'Your inquiry could not be sent. Please try again, or contact us by email.'}
        </p>
      </div>
    </form>
  )
}

export const CONTACT_ICONS = {
  WhatsApp: 'M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3zM8.5 10.5h7M8.5 13.5h4.5',
  Email: 'M3 6h18v12H3zM3 7l9 6 9-6',
  Phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z',
  Address: 'M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
}
