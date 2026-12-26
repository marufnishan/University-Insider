import { useParams, useSearchParams } from 'react-router-dom'
import { useStore } from '../store'
import { NEWS_CATEGORIES } from '../data/seed'
import { Deadlines, GuideCard, NewsCard, PageHead, SectionHead, Seo, Share, formatDate } from '../components/ui'
import { NotFound } from './Info'

export function News() {
  const { live, countryName } = useStore()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const country = params.get('country') ?? ''
  const set = (k, v) => setParams((p) => { v ? p.set(k, v) : p.delete(k); return p }, { replace: true })
  const match = (cat, place) => live.news.filter((n) => (!cat || n.category === cat) && (!place || n.country === place))
  const items = match(category, country)
  const place = countryName(country)
  // Each option shows how many updates it would give with the other filter as it is.
  const topicOption = (c) => <option key={c} value={c}>{c} ({match(c, country).length})</option>
  const nearby = live.news.filter((n) => n.category === category || n.country === country).slice(0, 3)
  const byCountry = match('', country).length
  const byTopic = match(category, '').length
  return (
    <>
      <Seo title="News & Updates" description="Embassy announcements, student visa updates, admissions news and policy changes." />
      <PageHead title="News & Updates" text="Embassy announcements, visa changes, admissions news and deadlines." />
      <div className="wrap section">
        <form className="form filters row" aria-label="Filter news" onSubmit={(e) => e.preventDefault()}>
          <label>Topic<select value={category} onChange={(e) => set('category', e.target.value)}><option value="">All topics</option>{NEWS_CATEGORIES.map(topicOption)}</select></label>
          <label>Country<select value={country} onChange={(e) => set('country', e.target.value)}><option value="">All countries</option>{live.countries.map((c) => <option key={c.id} value={c.id}>{c.name} ({match(category, c.id).length})</option>)}</select></label>
        </form>
        <h2 className="sr">Articles</h2>
        {items.length ? <div className="grid three">{items.map((n) => <NewsCard key={n.id} item={n} />)}</div> : (
          <>
            <div className="empty-news">
              <h2>No {category ? `“${category}” ` : ''}updates{country ? ` for ${place}` : ''} yet</h2>
              <p>New updates appear here as soon as they are published.</p>
              <div>
                {category && country && byCountry > 0 && <button className="btn" onClick={() => set('category', '')}>All {place} news ({byCountry})</button>}
                {category && country && byTopic > 0 && <button className="btn" onClick={() => set('country', '')}>{category} in all countries ({byTopic})</button>}
                {(category || country) && <button className="btn light" onClick={() => setParams({}, { replace: true })}>Clear filters</button>}
              </div>
            </div>
            {nearby.length > 0 && <><h2>Related updates</h2><div className="grid three">{nearby.map((n) => <NewsCard key={n.id} item={n} />)}</div></>}
          </>
        )}
      </div>
    </>
  )
}

function ArticleBody({ item, meta, children }) {
  return (
    <>
      <Seo title={item.title} description={item.excerpt} image={item.image} />
      <article className="wrap section article">
        <p className="tag">{item.category ?? item.topic}</p>
        <h1>{item.title}</h1>
        <p className="meta">{meta}</p>
        {item.image && <img src={item.image} alt="" />}
        <div className="prose">{item.body.map((p, i) => <p key={i}>{p}</p>)}</div>
        <Share key={item.id} title={item.title} />
      </article>
      {children}
    </>
  )
}

export function Article() {
  const { id } = useParams()
  const { live, countryName } = useStore()
  const item = live.news.find((n) => n.id === id)
  if (!item) return <NotFound />
  const score = (n) => (n.country === item.country ? 2 : 0) + (n.category === item.category ? 1 : 0)
  const related = live.news.filter((n) => n.id !== id).sort((a, b) => score(b) - score(a)).slice(0, 3)
  return (
    <ArticleBody item={item} meta={`${countryName(item.country)}, ${formatDate(item.date)}`}>
      {related.length > 0 && <section className="section grey"><div className="wrap"><SectionHead title="Related articles" to="/news" link="All news" /><div className="grid three">{related.map((n) => <NewsCard key={n.id} item={n} />)}</div></div></section>}
    </ArticleBody>
  )
}

export function Guide() {
  const { id } = useParams()
  const { live } = useStore()
  const item = live.guides.find((g) => g.id === id)
  if (!item) return <NotFound />
  const related = live.guides.filter((g) => g.id !== id).slice(0, 3)
  return (
    <ArticleBody item={item} meta={formatDate(item.date)}>
      {related.length > 0 && <section className="section grey"><div className="wrap"><SectionHead title="Related guides" to="/resources" link="All guides" /><div className="grid three">{related.map((g) => <GuideCard key={g.id} g={g} />)}</div></div></section>}
    </ArticleBody>
  )
}

export function Resources() {
  const { live, countryName } = useStore()
  return (
    <>
      <Seo title="Student Resources" description="Study abroad guides, scholarships and upcoming application deadlines." />
      <PageHead title="Student Resources" text="Guides, scholarships and deadlines to help you plan your application." />
      <nav className="subnav" aria-label="On this page"><div className="wrap"><a href="#guides">Study abroad guides</a><a href="#scholarships">Scholarships</a><a href="#deadlines">Upcoming deadlines</a></div></nav>
      <section id="guides" className="wrap section"><SectionHead title="Study abroad guides" /><div className="grid three">{live.guides.map((g) => <GuideCard key={g.id} g={g} />)}</div></section>
      <section id="scholarships" className="section grey"><div className="wrap">
        <SectionHead title="Scholarships" />
        <div className="grid three">{live.scholarships.map((s) => (
          <article key={s.id} id={s.id} className="panel scholarship">
            <h3>{s.title}</h3><p>{s.description}</p>
            <dl><div><dt>Country</dt><dd>{countryName(s.country)}</dd></div><div><dt>Level</dt><dd>{s.level}</dd></div><div><dt>Value</dt><dd>{s.value}</dd></div>{s.deadline && <div><dt>Deadline</dt><dd>{formatDate(s.deadline)}</dd></div>}</dl>
            {s.url && <a className="btn" href={s.url} target="_blank" rel="noreferrer">Official details<span className="sr">: {s.title}</span></a>}
          </article>
        ))}</div>
      </div></section>
      <section id="deadlines" className="wrap section"><SectionHead title="Upcoming deadlines" /><Deadlines /></section>
    </>
  )
}
