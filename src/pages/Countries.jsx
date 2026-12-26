import { Link, useParams } from 'react-router-dom'
import { useStore } from '../store'
import { CountryCard, List, NewsCard, PageHead, SectionHead, Seo, UniversityCard } from '../components/ui'
import { NotFound } from './Info'

export function Countries() {
  const { live } = useStore()
  return (
    <>
      <Seo title="Study in Countries" description="Compare study destinations: entry requirements, tuition fees, visas and intakes." />
      <PageHead title="Study in Countries" text="Choose a destination to see its universities, entry requirements, costs and visa steps." />
      <div className="wrap section grid three">{live.countries.map((c) => <CountryCard key={c.id} c={c} />)}</div>
    </>
  )
}

export function Country() {
  const { id } = useParams()
  const { live } = useStore()
  const c = live.countries.find((x) => x.id === id)
  if (!c) return <NotFound />
  const unis = live.universities.filter((u) => u.country === id)
  const news = live.news.filter((n) => n.country === id).slice(0, 3)
  return (
    <>
      <Seo title={`Study in ${c.name}`} description={c.intro} />
      <PageHead title={`Study in ${c.name}`} text={c.intro} image={c.image} flag={c.flag} />
      <nav className="subnav" aria-label="On this page"><div className="wrap">
        <a href="#overview">Overview</a><a href="#universities">Universities</a><a href="#admission">Admission & fees</a><a href="#visa">Student visa</a><a href="#apply">How to apply</a><a href="#news">News</a>
      </div></nav>
      <section id="overview" className="wrap section split">
        <div><h2>Overview</h2><p>{c.overview}</p></div>
        <div><h2>Why study in {c.name}?</h2><List items={c.why} /></div>
      </section>
      <section id="universities" className="section grey"><div className="wrap">
        <SectionHead title="Top universities" to={`/universities?country=${id}`} link="Search all" />
        {unis.length ? <div className="grid three">{unis.map((u) => <UniversityCard key={u.id} u={u} />)}</div> : <p>University profiles for {c.name} are coming soon.</p>}
        <h3 className="gap">Popular programmes</h3>
        <ul className="chips">{c.programmes.map((p) => <li key={p}>{p}</li>)}</ul>
      </div></section>
      <section id="admission" className="wrap section split">
        <div><h2>Admission requirements</h2><List items={c.admission} /></div>
        <div><h2>Tuition fees</h2><p>{c.tuition}</p></div>
      </section>
      <section id="visa" className="section grey"><div className="wrap split">
        <div><h2>Student visa requirements</h2><List items={c.visa} /></div>
        <p className="notice">Visa rules change often. Confirm every requirement with the official embassy or immigration website before you apply.</p>
      </div></section>
      <section id="apply" className="wrap section split">
        <div><h2>Application process</h2><List ordered items={c.process} /></div>
        <div><h2>Available intakes</h2><ul className="chips">{c.intakes.map((i) => <li key={i}>{i}</li>)}</ul><Link className="btn gap" to={`/contact?destination=${encodeURIComponent(c.name)}`}>Get guidance</Link></div>
      </section>
      <section id="news" className="section grey"><div className="wrap">
        <SectionHead title={`Latest from ${c.name}`} to={`/news?country=${id}`} link="More news" />
        {news.length ? <div className="grid three">{news.map((n) => <NewsCard key={n.id} item={n} />)}</div> : <p>No updates published yet.</p>}
      </div></section>
    </>
  )
}

export function Visa() {
  const { live } = useStore()
  return (
    <>
      <Seo title="Student Visa" description="Student visa requirements by study destination." />
      <PageHead title="Student Visa" text="What you will usually need, by destination. Always confirm the current rules with the official authority." />
      <div className="wrap section">
        {live.countries.map((c) => (
          <section key={c.id} id={c.id} className="visa-row">
            <h2>{c.flag && <img src={c.flag} alt="" className="flag" />}{c.name}</h2>
            <List items={c.visa} />
            <Link to={`/countries/${c.id}#apply`}>Application steps<span className="sr"> for {c.name}</span></Link>
          </section>
        ))}
      </div>
    </>
  )
}
