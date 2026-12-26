import { Link, useParams } from 'react-router-dom'
import { useStore } from '../store'
import { Emblem, List, PageHead, Seo, Share } from '../components/ui'
import { NotFound } from './Info'

export function ProfileCard({ p, compact }) {
  return (
    <article className={compact ? 'profile compact' : 'profile'}>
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
      <div className="wrap section grid two">{live.profiles.map((p) => <ProfileCard key={p.id} p={p} />)}</div>
    </>
  )
}

export function Profile() {
  const { id } = useParams()
  const p = useStore().live.profiles.find((x) => x.id === id)
  if (!p) return <NotFound />
  return (
    <>
      <Seo title={p.name} description={p.bio} />
      <div className="wrap section detail">
        <div className="prose">
          <h1>{p.name}</h1><p>{p.bio}</p>
          <h2>Notable achievements and research</h2><List items={p.achievements} />
          <Share key={p.id} title={p.name} />
        </div>
        <aside className="facts">
          <Emblem src={p.photo} name={p.name} round />
          <dl><div><dt>Position</dt><dd>{p.designation}</dd></div><div><dt>University</dt><dd>{p.university}</dd></div><div><dt>Research field</dt><dd>{p.field}</dd></div></dl>
          <Link to="/spotlight">All profiles</Link>
        </aside>
      </div>
    </>
  )
}
