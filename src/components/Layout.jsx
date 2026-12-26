import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useStore } from '../store'
import { useReveal } from '../reveal'
import SearchBox from './SearchBox'
import { CONTACT_ICONS } from './ui'
import { NEWS_CATEGORIES } from '../data/seed'

export function Logo() {
  const { logo } = useStore().data.settings
  return (
    <Link to="/" className="logo" aria-label="University Insider home">
      {logo ? <img src={logo} alt="University Insider" className="logo-custom" /> : (
        <><img src="/favicon.svg" alt="" width="40" height="40" /><span>University <b>Insider</b></span></>
      )}
    </Link>
  )
}

const SOCIAL_ICONS = {
  Facebook: <path d="M14 8.5h2.5V5H14c-2.5 0-4 1.6-4 4v2H7.5v3.5H10V21h3.6v-6.5h2.6l.6-3.5h-3.2V9.4c0-.6.2-.9.4-.9z" fill="currentColor" />,
  Instagram: <><path d="M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="16.6" cy="7.4" r="1.1" fill="currentColor" /></>,
  LinkedIn: <path d="M5 9.5h3.2V19H5zM6.6 4.8a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10.3 9.5h3v1.3c.5-.9 1.6-1.6 3-1.6 2.9 0 3.7 1.8 3.7 4.4V19h-3.2v-4.9c0-1.2-.3-2.1-1.5-2.1-1.3 0-1.8.9-1.8 2.1V19h-3.2z" fill="currentColor" />,
  YouTube: <path fillRule="evenodd" d="M6 6h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3zM10 9v6l5-3z" fill="currentColor" />,
}

export function SocialLinks({ icons }) {
  const s = useStore().data.settings
  const links = [['Facebook', s.facebook], ['Instagram', s.instagram], ['LinkedIn', s.linkedin], ['YouTube', s.youtube]]
  return (
    <ul className={icons ? 'social icons' : 'social'}>
      {links.filter(([, url]) => url).map(([name, url]) => <li key={name}><a href={url} target="_blank" rel="noreferrer">{icons ? <><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{SOCIAL_ICONS[name]}</svg><span className="sr">{name}</span></> : name}</a></li>)}
    </ul>
  )
}

export const whatsappUrl = (n) => `https://wa.me/${n.replace(/\D/g, '')}`

function Header() {
  const { live } = useStore()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const location = useLocation()
  useEffect(() => { setOpen(false); setMenu(null) }, [location])

  const nav = [
    ['Home', '/'],
    ['Study in Countries', '/countries', live.countries.map((c) => [c.name, `/countries/${c.id}`, c.flag])],
    ['Universities', '/universities'],
    ['News & Updates', '/news', NEWS_CATEGORIES.map((c) => [c, `/news?category=${encodeURIComponent(c)}`])],
    ['Student Visa', '/visa', live.countries.map((c) => [c.name, `/visa#${c.id}`, c.flag])],
    ['Academic Spotlight', '/spotlight'],
    ['Student Resources', '/resources', [['Study abroad guides', '/resources#guides'], ['Scholarships', '/resources#scholarships'], ['Upcoming deadlines', '/resources#deadlines']]],
    ['About Us', '/about'],
    ['Contact Us', '/contact'],
  ]

  const query = location.pathname === '/search' ? new URLSearchParams(location.search).get('q') ?? '' : ''

  return (
    <header className="header" onKeyDown={(e) => e.key === 'Escape' && (setMenu(null), setOpen(false))}>
      <div className="wrap header-top">
        <Logo />
        <SearchBox key={query} initial={query} />
        {/* On small screens these two are in the menu instead. */}
        <div className="header-links"><NavLink to="/about">About Us</NavLink><Link className="btn gold" to="/contact">Contact Us</Link></div>
        <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
        <ul className="wrap">
          {nav.map(([label, to, items]) => (
            <li key={to} className={[menu === to && 'show', (to === '/about' || to === '/contact') && 'menu-only'].filter(Boolean).join(' ') || undefined}
              onPointerEnter={(e) => e.pointerType === 'mouse' && !open && setMenu(items ? to : null)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && !open && setMenu(null)}
              onBlur={(e) => !open && !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}>
              <NavLink to={to} end={to === '/'} className={({ isActive }) => (isActive || (to === '/resources' && location.pathname.startsWith('/guides/')) ? 'active' : undefined)}>{label}</NavLink>
              {items && (
                <>
                  <button className="caret" aria-label={`${label} submenu`} aria-expanded={menu === to} onClick={() => setMenu(menu === to ? null : to)}>
                    <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="m1 1 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                  </button>
                  <ul className="dropdown">
                    {items.map(([text, href, flag]) => (
                      <li key={href}><Link to={href}>{flag && <img src={flag} alt="" className="flag" />}{text}</Link></li>
                    ))}
                  </ul>
                </>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function BreakingBar() {
  const items = useStore().data.settings.breaking
  const [paused, setPaused] = useState(false)
  if (!items.length) return null
  // Longer text gets more time, so the reading speed stays the same.
  const duration = `${Math.max(18, items.join('').length * 0.16)}s`
  const group = (hidden) => (
    <ul aria-hidden={hidden || undefined} style={{ animationDuration: duration }}>
      {items.map((text, i) => <li key={i}>{text}</li>)}
    </ul>
  )
  return (
    <section className={paused ? 'breaking paused' : 'breaking'} aria-label="Breaking news">
      <div className="wrap">
        <strong>Breaking</strong>
        {/* The second copy follows the first so the loop has no gap. */}
        <div className="ticker">{group(false)}{group(true)}</div>
        <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play breaking news' : 'Pause breaking news'}>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d={paused ? 'M4 2l10 6-10 6z' : 'M3 2h4v12H3zM9 2h4v12H9z'} fill="currentColor" /></svg>
        </button>
      </div>
    </section>
  )
}

function Newsletter() {
  const { subscribe } = useStore()
  const [msg, setMsg] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const email = new FormData(form).get('email').trim().toLowerCase()
    setMsg('Saving…')
    if (!await subscribe(email)) return setMsg('Could not save your address. Please try again.')
    form.reset()
    setMsg('Thank you. You are on the list.')
  }
  return (
    <form className="newsletter" onSubmit={submit}>
      <div><h2>Get study abroad updates by email</h2><p>Embassy news, scholarships and deadlines, straight to your inbox.</p></div>
      <div>
        <div className="newsletter-row"><input name="email" type="email" required placeholder="Email address" aria-label="Email address" autoComplete="email" /><button className="btn gold">Subscribe</button></div>
        <p role="status">{msg}</p>
      </div>
    </form>
  )
}

function Footer() {
  const { data: { settings: s }, live } = useStore()
  const contact = [['Email', s.email, `mailto:${s.email}`], ['Phone', s.phone, `tel:${s.phone.replace(/[^+\d]/g, '')}`], ['Address', s.address]].filter(([, text]) => text)
  return (
    <footer className="footer">
      <div className="wrap"><Newsletter /></div>
      <div className="wrap footer-main">
        <div className="footer-brand"><Logo /><p>{s.intro}</p><h2 className="sr">Follow us</h2><SocialLinks icons /></div>
        <div><h2>Quick links</h2><ul>
          <li><Link to="/universities">Universities</Link></li><li><Link to="/news">News & Updates</Link></li>
          <li><Link to="/visa">Student Visa</Link></li><li><Link to="/spotlight">Academic Spotlight</Link></li>
          <li><Link to="/resources">Student Resources</Link></li><li><Link to="/about">About Us</Link></li>
        </ul></div>
        <div><h2>Study destinations</h2><ul>
          {live.countries.slice(0, 6).map((c) => <li key={c.id}><Link to={`/countries/${c.id}`}>{c.flag && <img src={c.flag} alt="" className="flag" loading="lazy" />}{c.name}</Link></li>)}
          {live.countries.length > 6 && <li><Link to="/countries">All destinations</Link></li>}
        </ul></div>
        <div className="footer-contact"><h2>Contact</h2><ul>
          {contact.map(([label, text, href]) => <li key={label}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={CONTACT_ICONS[label]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg><span className="sr">{label}: </span>{href ? <a href={href}>{text}</a> : <span>{text}</span>}</li>)}
        </ul><Link className="btn outline" to="/contact">Book a consultation</Link></div>
      </div>
      <div className="footer-base"><div className="wrap">
        <p>© {new Date().getFullYear()} University Insider. All rights reserved.</p>
        <ul><li><Link to="/privacy">Privacy Policy</Link></li><li><Link to="/terms">Terms and Conditions</Link></li><li><Link to="/disclaimer">Disclaimer</Link></li></ul>
      </div></div>
    </footer>
  )
}

export default function Layout({ children }) {
  useReveal(useLocation().pathname)
  const { whatsapp } = useStore().data.settings
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <BreakingBar />
      <Header />
      <main id="content">{children}</main>
      <Footer />
      {/* Until a number is set in the admin panel, the button leads to the contact page. */}
      <aside aria-label="Quick contact">
        {whatsapp
          ? <a className="whatsapp" href={whatsappUrl(whatsapp)} target="_blank" rel="noreferrer"><ChatIcon /><span>WhatsApp</span></a>
          : <Link className="whatsapp" to="/contact"><ChatIcon /><span>WhatsApp</span></Link>}
      </aside>
    </>
  )
}

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M8.5 10.5h7M8.5 13.5h4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
)
