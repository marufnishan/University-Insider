import { Link, useParams } from 'react-router-dom'
import { useStore } from '../store'
import { Emblem, List, PageHead, SectionHead, Seo, Share } from '../components/ui'
import { NotFound } from './Info'

// Homepage sidebar card. The name link covers the whole card.
export function SpotlightCard({ p }) {
  return (
    <article className="spot-card">
      <header>
        <Emblem src={p.photo} name={p.name} round />
        <div><h3><Link to={`/spotlight/${p.id}`}>{p.name}</Link></h3><p>{p.designation}</p><p>{p.university}</p></div>
      </header>
      <p>{p.bio}</p>
      {p.achievements[0] && (
        <p className="award"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>{p.achievements[0]}</p>
      )}
      <div className="spot-foot">{p.field && <span className="pill gold">{p.field}</span>}<span className="more" aria-hidden="true">Read more</span></div>
    </article>
  )
}

function ProfileCard({ p }) {
  return (
    <article className="profile">
      <Emblem src={p.photo} name={p.name} round />
      <div>
        <h3><Link to={`/spotlight/${p.id}`}>{p.name}</Link></h3>
        <p className="meta">{p.designation}<br />{p.university}</p>
        <p className="field">{p.field}</p>
        <p>{p.bio}</p>
        {p.achievements[0] && <p className="achievement">{p.achievements[0]}</p>}
        <Link className="more" to={`/spotlight/${p.id}`}>Read more<span className="sr"> about {p.name}</span></Link>
      </div>
    </article>
  )
}

export function Spotlight() {
  const { live } = useStore()
  return (
    <>
      <Seo title="Academic Spotlight" description="Researchers, professors and scientists making a difference around the world." />
      <PageHead title="Academic Spotlight" text="Researchers, professors and scientists whose work is making a difference around the world." />
      <div className="section grey"><div className="wrap">
        <h2 className="sr">Featured profiles</h2>
        <div className="grid two">{live.profiles.map((p) => <div key={p.id} className="panel"><ProfileCard p={p} /></div>)}</div>
      </div></div>
    </>
  )
}

export function Profile() {
  const { id } = useParams()
  const { live } = useStore()
  const p = live.profiles.find((x) => x.id === id)
  if (!p) return <NotFound />
  const others = live.profiles.filter((x) => x.id !== id).slice(0, 2)
  return (
    <>
      <Seo title={p.name} description={p.bio} image={p.photo} />
      <section className="page-head profile-head"><div className="wrap">
        <Emblem src={p.photo} name={p.name} round />
        <div><h1>{p.name}</h1><p>{p.designation}, {p.university}</p><span className="pill gold">{p.field}</span></div>
      </div></section>
      <div className="wrap section split">
        <div><h2>Biography</h2><p className="lede">{p.bio}</p><Share key={p.id} title={p.name} /></div>
        <div className="panel tint"><h2>Notable achievements and research</h2><List items={p.achievements} /></div>
      </div>
      {others.length > 0 && <section className="section grey"><div className="wrap">
        <SectionHead title="More from the spotlight" to="/spotlight" link="All profiles" />
        <div className="grid two">{others.map((x) => <div key={x.id} className="panel"><ProfileCard p={x} /></div>)}</div>
      </div></section>}
    </>
  )
}
