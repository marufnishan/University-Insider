import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { LEVELS, SUBJECTS } from '../data/seed'
import { CountryCard, Deadlines, GuideCard, InquiryForm, NewsCard, SectionHead, Seo, UniversityCard } from '../components/ui'
import { BreakingBar } from '../components/Layout'
import { SpotlightCard } from './Spotlight'

const featured = (list) => list.filter((i) => i.featured)

function Finder() {
  const { live } = useStore()
  const navigate = useNavigate()
  const submit = (e) => {
    e.preventDefault()
    const chosen = [...new FormData(e.currentTarget)].filter(([, v]) => v)
    navigate(`/universities?${new URLSearchParams(chosen)}`)
  }
  return (
    <form className="form finder" onSubmit={submit} aria-label="Find a university">
      <label>Where do you want to study?
        <select name="country"><option value="">Any country</option>{live.countries.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
      </label>
      <label>Degree level
        <select name="level"><option value="">Any level</option>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select>
      </label>
      <label>Subject
        <select name="subject"><option value="">Any subject</option>{SUBJECTS.map((x) => <option key={x}>{x}</option>)}</select>
      </label>
      <button className="btn">Search universities</button>
    </form>
  )
}

export default function Home() {
  const { live, data: { settings: s } } = useStore()
  const lead = live.news.find((n) => n.featured) ?? live.news[0]
  const rest = live.news.filter((n) => n !== lead).slice(0, 4)
  const countries = featured(live.countries).slice(0, 6)
  const universities = featured(live.universities).slice(0, 6)
  const guides = featured(live.guides).slice(0, 3)
  return (
    <>
      <Seo description={s.heroText} />
      <section className="hero">
        {s.heroImage && <img src={s.heroImage} alt="" fetchPriority="high" />}
        <div className="wrap">
          <h1>{s.heroTitle}</h1>
          <p>{s.heroText}</p>
          <div className="actions">
            <Link className="btn gold" to="/countries">Explore Countries</Link>
            <Link className="btn outline" to="/universities">Find Universities</Link>
          </div>
        </div>
      </section>
      <div className="wrap finder-wrap"><Finder /></div>
      <BreakingBar />

      <div className="wrap section news-layout">
        <section>
          <SectionHead title="Latest News & Embassy Updates" to="/news" link="All news" />
          {lead ? <NewsCard item={lead} lead /> : <p>No news published yet.</p>}
          <div className="news-list">{rest.map((n) => <NewsCard key={n.id} item={n} />)}</div>
        </section>
        <aside className="spotlight" aria-labelledby="spot">
          <h2 id="spot">Global Academic Spotlight</h2>
          <ul>{featured(live.profiles).slice(0, 4).map((p) => <li key={p.id}><SpotlightCard p={p} /></li>)}</ul>
          <Link className="btn light" to="/spotlight">See all profiles</Link>
        </aside>
      </div>

      {countries.length > 0 && <section className="section grey"><div className="wrap">
        <SectionHead title="Explore Study Destinations" text="Entry requirements, costs, visas and intakes, country by country." to="/countries" link="All destinations" />
        <div className="grid mosaic">{countries.map((c) => <CountryCard key={c.id} c={c} />)}</div>
      </div></section>}

      {universities.length > 0 && <section className="section wrap">
        <SectionHead title="Featured Universities" text="Compare degrees, fees and locations." to="/universities" link="University directory" />
        <div className="grid three">{universities.map((u) => <UniversityCard key={u.id} u={u} />)}</div>
      </section>}

      <section className="section grey"><div className="wrap">
        <SectionHead title="Upcoming Deadlines" text="Admission and scholarship closing dates, soonest first." to="/resources#deadlines" link="All deadlines" />
        <Deadlines limit={6} />
      </div></section>

      {guides.length > 0 && <section className="section wrap">
        <SectionHead title="Study Abroad Guides" to="/resources" link="All guides" />
        <div className="grid three">{guides.map((g) => <GuideCard key={g.id} g={g} />)}</div>
      </section>}

      <section className="section grey"><div className="wrap"><div className="consult">
        <div className="consult-side"><img src="/images/friends.jpg" alt="" loading="lazy" /><div><h2>Talk through your plans</h2><p>Tell us where you would like to study and what you need help with. We can guide you on destinations, applications and visa preparation.</p></div></div>
        <InquiryForm />
      </div></div></section>
    </>
  )
}
