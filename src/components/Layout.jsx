import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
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

export function SocialLinks() {
  const s = useStore().data.settings
  const links = [['Facebook', s.facebook], ['Instagram', s.instagram], ['LinkedIn', s.linkedin], ['YouTube', s.youtube]]
  return (
    <ul className="social">
      {links.filter(([, url]) => url).map(([name, url]) => <li key={name}><a href={url} target="_blank" rel="noreferrer">{name}</a></li>)}
    </ul>
  )
}

export const whatsappUrl = (n) => `https://wa.me/${n.replace(/\D/g, '')}`

function Header() {
  const { live } = useStore()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()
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
  const submit = (e) => {
    e.preventDefault()
    const q = new FormData(e.currentTarget).get('q').trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="header" onKeyDown={(e) => e.key === 'Escape' && (setMenu(null), setOpen(false))}>
      <div className="wrap header-top">
        <Logo />
        <form className="site-search" role="search" onSubmit={submit}>
          <input key={query} defaultValue={query} type="search" name="q" placeholder="Search countries, universities, news" aria-label="Search the website" />
          <button>Search</button>
        </form>
        <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
        <ul className="wrap">
          {nav.map(([label, to, items]) => (
            <li key={to} className={menu === to ? 'show' : undefined}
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
        <button onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}<span className="sr"> breaking news</span></button>
      </div>
    </section>
  )
}

function Newsletter() {
  const { save, data } = useStore()
  const [msg, setMsg] = useState('')
  const submit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const email = new FormData(form).get('email').trim().toLowerCase()
    if (data.subscribers.some((s) => s.email === email)) return setMsg('This address is already on the list.')
    if (!save('subscribers', { email, date: new Date().toISOString() }, email)) return setMsg('Could not save your address. Please try again.')
    form.reset()
    setMsg('Saved. Preview version: the address is stored in this browser only.')
  }
  return (
    <form className="newsletter" onSubmit={submit}>
      <label htmlFor="nl">Get study abroad updates by email</label>
      <div><input id="nl" name="email" type="email" required placeholder="Email address" /><button className="btn gold">Subscribe</button></div>
      <p role="status">{msg}</p>
    </form>
  )
}

function Footer() {
  const { data: { settings: s }, live } = useStore()
  return (
    <footer className="footer">
      <div className="wrap footer-top"><div><Logo /><p>{s.intro}</p></div><Newsletter /></div>
      <div className="wrap footer-cols">
        <div><h2>Quick links</h2><ul>
          <li><Link to="/universities">Universities</Link></li><li><Link to="/news">News & Updates</Link></li>
          <li><Link to="/visa">Student Visa</Link></li><li><Link to="/spotlight">Academic Spotlight</Link></li>
          <li><Link to="/resources">Student Resources</Link></li><li><Link to="/about">About Us</Link></li>
        </ul></div>
        <div><h2>Study destinations</h2><ul>{live.countries.map((c) => <li key={c.id}><Link to={`/countries/${c.id}`}>{c.name}</Link></li>)}</ul></div>
        <div><h2>Contact</h2><ul>
          <li><a href={`mailto:${s.email}`}>{s.email}</a></li><li>{s.phone}</li><li>{s.address}</li>
          <li><Link to="/contact">Book a consultation</Link></li>
        </ul></div>
        <div><h2>Follow us</h2><SocialLinks /></div>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} University Insider. All rights reserved.</p>
        <ul><li><Link to="/privacy">Privacy Policy</Link></li><li><Link to="/terms">Terms and Conditions</Link></li><li><Link to="/disclaimer">Disclaimer</Link></li></ul>
      </div>
    </footer>
  )
}

export default function Layout({ children }) {
  const { whatsapp } = useStore().data.settings
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <Header />
      <BreakingBar />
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
