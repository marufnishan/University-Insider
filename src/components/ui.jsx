import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { LEVELS } from '../data/seed'

export const formatDate = (d) => {
  const date = new Date(`${d}T00:00:00`)
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
export const formatFee = (fee) => (typeof fee === 'number' ? `US$${fee.toLocaleString('en-US')} per year` : 'Contact university')

export function Seo({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | University Insider` : 'University Insider | Your Gateway to Global Education'
    if (description) document.querySelector('meta[name="description"]').content = description
  }, [title, description])
  return null
}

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

export function NewsCard({ item, lead }) {
  const { countryName } = useStore()
  return (
    <article className={lead ? 'news-card lead' : 'news-card'}>
      <div className="thumb"><img src={item.image} alt="" loading="lazy" /></div>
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
      <img src={c.image} alt="" loading="lazy" />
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
        <img src={u.image} alt="" loading="lazy" />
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
      <div className="thumb"><img src={g.image} alt="" loading="lazy" /></div>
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
  const { live, save } = useStore()
  const [state, setState] = useState('')
  const submit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const ok = save('inquiries', { ...values, date: new Date().toISOString(), handled: false }, values.name)
    if (ok) form.reset()
    setState(ok ? 'ok' : 'error')
  }
  return (
    <form className="form inquiry" onSubmit={submit}>
      <label className="full">Full name<input name="name" required autoComplete="name" /></label>
      <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
      <label>Phone number<input name="phone" type="tel" required autoComplete="tel" /></label>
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
      <label className="full">Message or inquiry<textarea name="message" rows="4" required /></label>
      <div className="full">
        <button className="btn">Send inquiry</button>
        <p role="status" className="form-note">
          {state === 'ok' && 'Inquiry saved. Preview version: it appears in this browser’s admin panel and is not emailed to anyone yet.'}
          {state === 'error' && 'Your inquiry could not be saved. Please contact us by email instead.'}
        </p>
      </div>
    </form>
  )
}
