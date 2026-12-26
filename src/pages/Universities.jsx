import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useStore } from '../store'
import { Emblem, List, PageHead, SectionHead, Seo, UniversityCard, formatDate, formatFee, withArticle } from '../components/ui'
import { NotFound } from './Info'

// Missing fees and rankings sort last.
const SORTS = {
  fee: (a, b) => (a.fee ?? Infinity) - (b.fee ?? Infinity),
  ranking: (a, b) => (a.ranking ?? Infinity) - (b.ranking ?? Infinity),
  name: (a, b) => a.name.localeCompare(b.name),
}

export function Universities() {
  const [open, setOpen] = useState(false)
  const { live, options: choices, data: { settings } } = useStore()
  const fees = settings.feeLimits.map((n) => Number(n.replace(/[^\d.]/g, ''))).filter((n) => n > 0).sort((a, b) => a - b).map((n) => [String(n), `Up to US$${n.toLocaleString('en-US')}`])
  const [params, setParams] = useSearchParams()
  const f = Object.fromEntries(params)
  const set = (key, value) => setParams((p) => { value ? p.set(key, value) : p.delete(key); return p }, { replace: true })

  const results = live.universities.filter((u) =>
    (!f.name || u.name.toLowerCase().includes(f.name.trim().toLowerCase())) &&
    (!f.country || u.country === f.country) &&
    (!f.subject || u.subjects.includes(f.subject)) &&
    (!f.level || u.levels.includes(f.level)) &&
    (!f.intake || u.intakes.includes(f.intake)) &&
    (!f.fee || (typeof u.fee === 'number' && u.fee <= Number(f.fee))))
  if (SORTS[f.sort]) results.sort(SORTS[f.sort])
  const active = ['name', 'country', 'subject', 'level', 'fee', 'intake'].filter((k) => f[k]).length

  const select = (key, label, any, options) => (
    <label>{label}
      <select value={f[key] ?? ''} onChange={(e) => set(key, e.target.value)}>
        <option value="">{any}</option>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  )
  const same = (list) => list.map((x) => [x, x])

  return (
    <>
      <Seo title="University Directory" description="Search universities by country, subject, degree level, tuition fee and intake." />
      <PageHead title="University Directory" text={settings.universitiesText} />
      <div className="wrap section directory">
        <button className="btn light filter-toggle" aria-expanded={open} aria-controls="filters" onClick={() => setOpen(!open)}>{open ? 'Hide filters' : 'Show filters'}{active > 0 && ` (${active} active)`}</button>
        <form id="filters" className={open ? 'form filters open' : 'form filters'} onSubmit={(e) => e.preventDefault()} aria-label="Filter universities">
          <label>University name<input type="search" value={f.name ?? ''} onChange={(e) => set('name', e.target.value)} /></label>
          {select('country', 'Country', 'All countries', live.countries.map((c) => [c.id, c.name]))}
          {select('subject', 'Academic subject', 'All subjects', same(choices.subjects))}
          {select('level', 'Degree level', 'All levels', same(choices.levels))}
          {select('fee', 'Tuition fee per year', 'Any fee', fees)}
          {select('intake', 'Available intake', 'Any intake', same(choices.intakes))}
          <button type="button" className="btn light" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
        </form>
        <div>
          <h2 className="sr">Results</h2>
          <div className="form results-bar">
            <p role="status" className="count">{results.length} {results.length === 1 ? 'university' : 'universities'} found</p>
            <label>Sort by<select value={f.sort ?? ''} onChange={(e) => set('sort', e.target.value)}><option value="">Recommended</option><option value="fee">Lowest fee</option><option value="ranking">World ranking</option><option value="name">Name</option></select></label>
          </div>
          {results.length ? <div className="grid two">{results.map((u) => <UniversityCard key={u.id} u={u} />)}</div>
            : <p className="notice">No universities match these filters. Try removing one of them.</p>}
        </div>
      </div>
    </>
  )
}

export function University() {
  const { id } = useParams()
  const { live, countryName } = useStore()
  const u = live.universities.find((x) => x.id === id)
  if (!u) return <NotFound />
  const score = (x) => (x.country === u.country ? 2 : 0) + x.subjects.filter((s) => u.subjects.includes(s)).length
  const similar = live.universities.filter((x) => x.id !== id && score(x) > 0).sort((a, b) => score(b) - score(a)).slice(0, 3)
  return (
    <>
      <Seo title={u.name} description={`${u.name}, ${u.city}: programmes, admission requirements and tuition fees.`} image={u.image} />
      <PageHead title={u.name} text={`${u.city}, ${countryName(u.country)}`} image={u.image} />
      <div className="wrap section detail">
        <div className="prose">
          <h2>About the university</h2><p className="lede">{u.about}</p>
          <div className="grid two gap">
            <div className="panel"><h2>Programmes</h2><List items={u.programmes} /></div>
            <div className="panel"><h2>Admission requirements</h2><List items={u.admission} /></div>
          </div>
        </div>
        <aside className="facts">
          <Emblem src={u.logo} name={u.name} />
          <dl>
            <div><dt>Tuition</dt><dd>{formatFee(u.fee)}</dd></div>
            {u.ranking && <div><dt>World ranking</dt><dd>#{u.ranking}</dd></div>}
            <div><dt>Degree levels</dt><dd>{u.levels.join(', ')}</dd></div>
            <div><dt>Intakes</dt><dd>{u.intakes.join(', ')}</dd></div>
            {u.deadline && <div><dt>Application deadline</dt><dd>{formatDate(u.deadline)}</dd></div>}
          </dl>
          {u.applyUrl && <a className="btn" href={u.applyUrl} target="_blank" rel="noreferrer">Official application site</a>}
          <Link to={`/countries/${u.country}`}>Study in {withArticle(countryName(u.country))}</Link>
        </aside>
      </div>
      {similar.length > 0 && <section className="section grey"><div className="wrap"><SectionHead title="Similar universities" to="/universities" link="University directory" /><div className="grid three">{similar.map((x) => <UniversityCard key={x.id} u={x} />)}</div></div></section>}
    </>
  )
}
