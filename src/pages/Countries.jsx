import { Link, useParams } from 'react-router-dom'
import { useStore } from '../store'
import { CountryCard, List, NewsCard, PageHead, SectionHead, Seo, UniversityCard, withArticle } from '../components/ui'
import { NotFound } from './Info'

export function Countries() {
  const { live } = useStore()
  return (
    <>
      <Seo title="Study in Countries" description="Compare study destinations: entry requirements, tuition fees, visas and intakes." />
      <PageHead title="Study in Countries" text="Choose a destination to see its universities, entry requirements, costs and visa steps." />
      <div className="wrap section">
        <h2 className="sr">Destinations</h2>
        <div className="grid three">{live.countries.map((c) => <CountryCard key={c.id} c={c} />)}</div>
        <div className="cta-strip">
          <div><h2>Not sure which country suits you?</h2><p>Tell us your subject, budget and plans, and we will help you compare.</p></div>
          <Link className="btn gold" to="/contact">Get guidance</Link>
        </div>
      </div>
    </>
  )
}

export function Country() {
  const { id } = useParams()
  const { live } = useStore()
  const c = live.countries.find((x) => x.id === id)
  if (!c) return <NotFound />
  const name = withArticle(c.name)
  const unis = live.universities.filter((u) => u.country === id)
  const news = live.news.filter((n) => n.country === id).slice(0, 3)
  return (
    <>
      <Seo title={`Study in ${name}`} description={c.intro} image={c.image} />
      <PageHead title={`Study in ${name}`} text={c.intro} image={c.image} flag={c.flag} />
      <nav className="subnav" aria-label="On this page"><div className="wrap">
        <a href="#overview">Overview</a><a href="#universities">Universities</a><a href="#admission">Admission & fees</a><a href="#visa">Student visa</a><a href="#apply">How to apply</a><a href="#news">News</a>
      </div></nav>

      <section id="overview" className="wrap section split">
        <div><h2>Overview</h2><p className="lede">{c.overview}</p></div>
        <div className="panel tint"><h2>Why study in {name}?</h2><List items={c.why} /></div>
      </section>

      <section id="universities" className="section grey"><div className="wrap">
        <SectionHead title="Top universities" to={`/universities?country=${id}`} link="Search all" />
        <div className="grid three uni-row">
          {unis.map((u) => <UniversityCard key={u.id} u={u} />)}
          <div className="panel programmes">
            {!unis.length && <p>University profiles for {name} are coming soon.</p>}
            <h3>Popular programmes</h3>
            <ul className="chips">{c.programmes.map((p) => <li key={p}>{p}</li>)}</ul>
            <Link className="btn light" to={`/universities?country=${id}`}>Find a programme</Link>
          </div>
        </div>
      </div></section>

      <section className="wrap section">
        <h2>What you will need</h2>
        <div className="grid three">
          <div id="admission" className="panel"><h3>Admission requirements</h3><List items={c.admission} /></div>
          <div id="visa" className="panel"><h3>Student visa requirements</h3><List items={c.visa} /></div>
          <div className="panel"><h3>Tuition fees</h3><p>{c.tuition}</p><h3>Available intakes</h3><ul className="chips">{c.intakes.map((i) => <li key={i}>{i}</li>)}</ul></div>
        </div>
        <p className="notice gap">Visa rules change often. Confirm every requirement with the official embassy or immigration website before you apply.</p>
      </section>

      <section id="apply" className="section process"><div className="wrap">
        <div className="section-head"><h2>Application process</h2><Link className="btn gold" to={`/contact?destination=${encodeURIComponent(c.name)}`}>Get guidance</Link></div>
        <ol>{c.process.map((step, i) => <li key={i}>{step}</li>)}</ol>
      </div></section>

      <section id="news" className="section wrap">
        <SectionHead title={`Latest from ${name}`} to={`/news?country=${id}`} link="More news" />
        {news.length === 1 && <NewsCard item={news[0]} wide />}
        {news.length > 1 && <div className="grid three">{news.map((n) => <NewsCard key={n.id} item={n} />)}</div>}
        {!news.length && <p>No updates published yet.</p>}
      </section>
    </>
  )
}

export function Visa() {
  const { live } = useStore()
  return (
    <>
      <Seo title="Student Visa" description="Student visa requirements by study destination." />
      <PageHead title="Student Visa" text="What you will usually need, by destination." />
      <nav className="subnav" aria-label="Destinations"><div className="wrap">
        {live.countries.map((c) => <a key={c.id} href={`#${c.id}`}>{c.flag && <img src={c.flag} alt="" className="flag" />}{c.name}</a>)}
      </div></nav>
      <div className="wrap section">
        <p className="notice">Visa rules change often. Always confirm the current requirements with the official embassy or immigration authority before you apply or pay.</p>
        <div className="grid two gap">
          {live.countries.map((c) => (
            <section key={c.id} id={c.id} className="panel visa-card">
              <h2>{c.flag && <img src={c.flag} alt="" className="flag" />}{c.name}</h2>
              <List items={c.visa} />
              <Link className="more" to={`/countries/${c.id}#apply`}>Application steps<span className="sr"> for {c.name}</span></Link>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
