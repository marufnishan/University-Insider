import { useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { isValidBackup, useStore } from '../store'
import { INTAKES, LEVELS, NEWS_CATEGORIES, SUBJECTS } from '../data/seed'
import { Seo } from '../components/ui'
import './admin.css'

// Field: [key, label, type, options]. Types: text, long, lines, number, date, url, image, check, select, multi, country
const F = {
  image: ['image', 'Image', 'image'],
  country: ['country', 'Country', 'country'],
  body: ['body', 'Article text (one paragraph per line)', 'lines'],
}
const SCHEMAS = {
  countries: { label: 'Countries', one: 'country', title: 'name', fields: [
    ['name', 'Country name', 'text'], ['flag', 'Flag', 'image'], ['image', 'Banner image', 'image'], ['intro', 'Short introduction', 'long'], ['overview', 'Overview', 'long'],
    ['why', 'Why study here (one per line)', 'lines'], ['programmes', 'Popular programmes (one per line)', 'lines'], ['admission', 'Admission requirements (one per line)', 'lines'], ['tuition', 'Tuition fees', 'long'],
    ['visa', 'Visa requirements (one per line)', 'lines'], ['process', 'Application steps (one per line)', 'lines'], ['intakes', 'Intakes', 'multi', INTAKES]] },
  universities: { label: 'Universities', one: 'university', title: 'name', fields: [
    ['name', 'University name', 'text'], ['logo', 'Logo', 'image'], ['image', 'Campus photograph', 'image'], F.country, ['city', 'City', 'text'], ['about', 'About', 'long'],
    ['levels', 'Degree levels', 'multi', LEVELS], ['subjects', 'Subjects', 'multi', SUBJECTS], ['programmes', 'Programmes (one per line)', 'lines'], ['admission', 'Admission requirements (one per line)', 'lines'],
    ['fee', 'Tuition fee per year (US$)', 'number'], ['ranking', 'World ranking (optional)', 'number'], ['intakes', 'Intakes', 'multi', INTAKES], ['deadline', 'Application deadline', 'date'], ['applyUrl', 'Official application link', 'url']] },
  news: { label: 'News & embassy updates', one: 'news article', title: 'title', fields: [
    ['title', 'Headline', 'text'], ['category', 'Topic', 'select', NEWS_CATEGORIES], F.country, ['date', 'Publication date', 'date'], F.image, ['excerpt', 'Short description', 'long'], F.body] },
  scholarships: { label: 'Scholarships', one: 'scholarship', title: 'title', fields: [
    ['title', 'Title', 'text'], F.country, ['level', 'Degree level', 'select', LEVELS], ['value', 'Value', 'text'], ['deadline', 'Deadline', 'date'], ['url', 'Official link', 'url'], ['description', 'Description', 'long']] },
  profiles: { label: 'Academic spotlight', one: 'profile', title: 'name', fields: [
    ['name', 'Full name', 'text'], ['photo', 'Photograph', 'image'], ['designation', 'Academic designation', 'text'], ['university', 'University', 'text'], ['field', 'Research field', 'text'], ['bio', 'Short biography', 'long'], ['achievements', 'Achievements (one per line)', 'lines']] },
  guides: { label: 'Study abroad articles', one: 'article', title: 'title', fields: [
    ['title', 'Title', 'text'], ['topic', 'Topic', 'text'], ['date', 'Publication date', 'date'], F.image, ['excerpt', 'Short description', 'long'], F.body] },
  team: { label: 'Our team', one: 'team member', title: 'name', noFeature: true, fields: [
    ['name', 'Full name', 'text'], ['photo', 'Photograph', 'image'], ['role', 'Role', 'text'], ['bio', 'Short introduction', 'long']] },
}
const SETTINGS = [
  ['Homepage', [['heroTitle', 'Banner headline', 'text'], ['heroText', 'Banner description', 'long'], ['heroImage', 'Banner image', 'image'], ['breaking', 'Breaking news (one per line, empty to hide)', 'lines']]],
  ['Branding', [['logo', 'Logo (for dark backgrounds)', 'image'], ['intro', 'Footer introduction', 'long']]],
  ['Contact information', [['email', 'Email', 'text'], ['phone', 'Phone', 'text'], ['whatsapp', 'WhatsApp number with country code', 'text'], ['address', 'Address', 'text'], ['facebook', 'Facebook link', 'url'], ['instagram', 'Instagram link', 'url'], ['linkedin', 'LinkedIn link', 'url'], ['youtube', 'YouTube link', 'url']]],
]
const REQUIRED = ['name', 'title', 'date', 'country', 'category', 'level', 'heroTitle']
const FULL = 'Could not save: this browser’s storage is full. Try smaller or fewer uploaded images.'

const blank = (type) => (type === 'lines' || type === 'multi' ? [] : type === 'number' ? null : '')
const clean = (values, fields) => {
  const out = { ...values }
  fields.forEach(([k, , t]) => { if (t === 'lines') out[k] = out[k].map((l) => l.trim()).filter(Boolean) })
  return out
}

// Shrinks uploads so they fit in browser storage. SVGs are stored unchanged.
async function readImage(file) {
  const url = await new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result)
    r.onerror = reject
    r.readAsDataURL(file)
  })
  if (file.type === 'image/svg+xml') return url
  const img = new Image()
  img.src = url
  await img.decode()
  const scale = Math.min(1, 1400 / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.width * scale)
  canvas.height = Math.round(img.height * scale)
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/webp', 0.8) // webp keeps logo transparency
}

function ImageField({ label, value, onChange }) {
  const [error, setError] = useState('')
  const upload = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try { onChange(await readImage(file)); setError('') } catch { setError('That file could not be read as an image.') }
  }
  return (
    <fieldset className="image-field">
      <legend>{label}</legend>
      {value && <img src={value} alt="Current selection" />}
      <div>
        <input type="file" accept="image/*" aria-label={`Upload ${label}`} onChange={upload} />
        <input type="text" aria-label={`${label} address`} placeholder="or paste an image address" value={value.startsWith('data:') ? '' : value} onChange={(e) => onChange(e.target.value)} />
        {value && <button type="button" className="link" onClick={() => onChange('')}>Remove image</button>}
        {error && <p className="error">{error}</p>}
      </div>
    </fieldset>
  )
}

function Field({ field: [key, label, type, options], value, onChange }) {
  const { data } = useStore()
  const required = REQUIRED.includes(key)
  if (type === 'image') return <ImageField label={label} value={value} onChange={onChange} />
  if (type === 'multi') return (
    <fieldset><legend>{label}</legend><div className="boxes">{options.map((o) => (
      <label key={o}><input type="checkbox" checked={value.includes(o)} onChange={(e) => onChange(options.filter((x) => (x === o ? e.target.checked : value.includes(x))))} />{o}</label>
    ))}</div></fieldset>
  )
  let input
  if (type === 'long') input = <textarea rows="3" value={value} onChange={(e) => onChange(e.target.value)} />
  else if (type === 'lines') input = <textarea rows="5" value={value.join('\n')} onChange={(e) => onChange(e.target.value ? e.target.value.split('\n') : [])} />
  else if (type === 'select' || type === 'country') {
    const opts = type === 'country' ? data.countries.map((c) => [c.id, c.name]) : options.map((o) => [o, o])
    input = <select required={required} value={value} onChange={(e) => onChange(e.target.value)}><option value="">Select</option>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
  } else if (type === 'number') input = <input type="number" min="0" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />
  else input = <input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} />
  return <label>{label}{required && ' *'}{input}</label>
}

function Collection({ list }) {
  const { data, save, remove } = useStore()
  const { label, one, title, noFeature } = SCHEMAS[list]
  const [confirm, setConfirm] = useState(null)
  const [error, setError] = useState('')
  const toggle = (item, change) => setError(save(list, { ...item, ...change }) ? '' : FULL)
  return (
    <>
      <Seo title={`${label} | Admin`} noindex />
      <div className="admin-head"><h1>{label}</h1><Link className="btn" to={`/admin/${list}/new`}>Add {one}</Link></div>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="table"><table>
        <thead><tr><th>Name</th><th>Status</th>{!noFeature && <th>Featured</th>}<th>Actions</th></tr></thead>
        <tbody>{data[list].map((i) => (
          <tr key={i.id}>
            <td><Link to={`/admin/${list}/${i.id}`}>{i[title]}</Link></td>
            <td><span className={i.status === 'published' ? 'pill' : 'pill draft'}>{i.status === 'published' ? 'Published' : 'Draft'}</span></td>
            {!noFeature && <td><input type="checkbox" aria-label={`Feature ${i[title]}`} checked={!!i.featured} onChange={(e) => toggle(i, { featured: e.target.checked })} /></td>}
            <td className="row-actions">
              <button className="link" onClick={() => toggle(i, { status: i.status === 'published' ? 'draft' : 'published' })}>{i.status === 'published' ? 'Unpublish' : 'Publish'}</button>
              {confirm === i.id
                ? <><button className="link danger" onClick={() => { remove(list, i.id); setConfirm(null) }}>Confirm delete</button><button className="link" onClick={() => setConfirm(null)}>Cancel</button></>
                : <button className="link danger" onClick={() => setConfirm(i.id)}>Delete</button>}
            </td>
          </tr>
        ))}</tbody>
      </table></div>
      {!data[list].length && <p>Nothing here yet.</p>}
    </>
  )
}

function Editor({ list }) {
  const { id } = useParams()
  const { data, save } = useStore()
  const navigate = useNavigate()
  const { one, title, fields, noFeature } = SCHEMAS[list]
  const existing = data[list].find((i) => i.id === id)
  const [values, setValues] = useState(() => ({ featured: false, ...Object.fromEntries(fields.map(([k, , t]) => [k, blank(t)])), ...existing }))
  const [error, setError] = useState('')
  if (id !== 'new' && !existing) return <Navigate to={`/admin/${list}`} replace />
  const submit = (e) => {
    e.preventDefault()
    const status = e.nativeEvent.submitter?.value === 'draft' ? 'draft' : 'published'
    if (save(list, { ...clean(values, fields), status }, values[title])) navigate(`/admin/${list}`)
    else setError(FULL)
  }
  return (
    <>
      <Seo title={`${existing ? 'Edit' : 'Add'} ${one} | Admin`} noindex />
      <div className="admin-head"><h1>{existing ? `Edit ${one}` : `Add ${one}`}</h1><Link to={`/admin/${list}`}>Cancel</Link></div>
      <form className="form editor" onSubmit={submit}>
        {fields.map((f) => <Field key={f[0]} field={f} value={values[f[0]]} onChange={(v) => setValues((s) => ({ ...s, [f[0]]: v }))} />)}
        {!noFeature && <label className="inline"><input type="checkbox" checked={values.featured} onChange={(e) => setValues((s) => ({ ...s, featured: e.target.checked }))} />Feature on the homepage</label>}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="save-bar"><button className="btn" value="published">Publish</button><button className="btn light" value="draft">Save as draft</button></div>
      </form>
    </>
  )
}

function Settings() {
  const { data, saveSettings } = useStore()
  const [values, setValues] = useState(data.settings)
  const [msg, setMsg] = useState('')
  const submit = (e) => {
    e.preventDefault()
    const next = clean(values, SETTINGS.flatMap(([, f]) => f))
    setMsg(saveSettings(next) ? 'Changes saved.' : FULL)
  }
  return (
    <form className="form editor" onSubmit={submit}>
      <Seo title="Homepage & contact | Admin" noindex />
      <h1>Homepage & contact</h1>
      {SETTINGS.map(([heading, fields]) => (
        <section key={heading}><h2>{heading}</h2>{fields.map((f) => <Field key={f[0]} field={f} value={values[f[0]]} onChange={(v) => { setMsg(''); setValues((s) => ({ ...s, [f[0]]: v })) }} />)}</section>
      ))}
      <div className="save-bar"><button className="btn">Save changes</button><p role="status">{msg}</p></div>
    </form>
  )
}

function Inquiries() {
  const { data, save, remove } = useStore()
  const [confirm, setConfirm] = useState(null)
  return (
    <>
      <Seo title="Student inquiries | Admin" noindex />
      <h1>Student inquiries</h1>
      {!data.inquiries.length && <p>No inquiries yet. Messages sent through the contact form in this browser appear here.</p>}
      {data.inquiries.map((q) => (
        <article key={q.id} className={q.handled ? 'inquiry-item handled' : 'inquiry-item'}>
          <h2>{q.name}</h2>
          <p><a href={`mailto:${q.email}`}>{q.email}</a>, {q.phone}</p>
          <p>{q.destination}, {q.level}, {new Date(q.date).toLocaleString('en-GB')}</p>
          <p className="message">{q.message}</p>
          <div className="row-actions"><button className="link" onClick={() => save('inquiries', { ...q, handled: !q.handled })}>{q.handled ? 'Reopen' : 'Mark as handled'}</button>{confirm === q.id
            ? <><button className="link danger" onClick={() => { remove('inquiries', q.id); setConfirm(null) }}>Confirm delete</button><button className="link" onClick={() => setConfirm(null)}>Cancel</button></>
            : <button className="link danger" onClick={() => setConfirm(q.id)}>Delete</button>}</div>
        </article>
      ))}
      <h2>Newsletter subscribers ({data.subscribers.length})</h2>
      <ul>{data.subscribers.map((s) => <li key={s.id}>{s.email}</li>)}</ul>
    </>
  )
}

function Backup() {
  const { data, replaceAll, reset } = useStore()
  const [msg, setMsg] = useState('')
  const [confirm, setConfirm] = useState(false)
  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `university-insider-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const restore = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    let next
    try { next = JSON.parse(await file.text()) } catch { /* handled below */ }
    if (!isValidBackup(next)) return setMsg('That file is not a University Insider backup. Nothing was changed.')
    setMsg(replaceAll(next) ? 'Backup restored.' : FULL)
  }
  return (
    <>
      <Seo title="Backup | Admin" noindex />
      <h1>Backup</h1>
      <p>Download a copy of all content, or restore one. Restoring replaces everything currently saved.</p>
      <div className="backup">
        <button className="btn" onClick={download}>Download backup</button>
        <label>Restore from file<input type="file" accept="application/json,.json" onChange={restore} /></label>
        {confirm
          ? <div className="row-actions"><button className="link danger" onClick={() => { setMsg(reset() ? 'Sample content restored.' : FULL); setConfirm(false) }}>Yes, erase my changes</button><button className="link" onClick={() => setConfirm(false)}>Cancel</button></div>
          : <button className="link danger" onClick={() => setConfirm(true)}>Reset to sample content</button>}
      </div>
      <p role="status">{msg}</p>
    </>
  )
}

function Dashboard() {
  const { data } = useStore()
  return (
    <>
      <Seo title="Dashboard | Admin" noindex />
      <h1>Dashboard</h1>
      <div className="quick-actions">
        <Link className="btn" to="/admin/news/new">Add news article</Link>
        <Link className="btn light" to="/admin/universities/new">Add university</Link>
        <Link className="btn light" to="/admin/settings">Edit homepage</Link>
      </div>
      <div className="tiles">
        {Object.entries(SCHEMAS).map(([k, s]) => {
          const drafts = data[k].filter((i) => i.status !== 'published').length
          return <Link key={k} to={`/admin/${k}`}><b>{data[k].length}</b>{s.label}<small>{drafts ? `${drafts} in draft` : 'All published'}</small></Link>
        })}
        <Link to="/admin/inquiries"><b>{data.inquiries.filter((q) => !q.handled).length}</b>Open inquiries<small>{data.inquiries.length} in total</small></Link>
      </div>
    </>
  )
}

export default function Admin() {
  return (
    <div className="admin">
      <aside>
        <Link to="/" className="back">View website</Link>
        <nav aria-label="Admin">
          <NavLink to="/admin" end>Dashboard</NavLink>
          {Object.entries(SCHEMAS).map(([k, s]) => <NavLink key={k} to={`/admin/${k}`}>{s.label}</NavLink>)}
          <NavLink to="/admin/inquiries">Student inquiries</NavLink>
          <NavLink to="/admin/settings">Homepage & contact</NavLink>
          <NavLink to="/admin/backup">Backup</NavLink>
        </nav>
      </aside>
      <main>
        <p className="notice">Preview version: there is no login yet, and changes are saved in this browser only.</p>
        <Routes>
          <Route index element={<Dashboard />} />
          {Object.keys(SCHEMAS).flatMap((k) => [
            <Route key={k} path={k} element={<Collection key={k} list={k} />} />,
            <Route key={`${k}-edit`} path={`${k}/:id`} element={<Editor key={k} list={k} />} />,
          ])}
          <Route path="inquiries" element={<Inquiries />} />
          <Route path="settings" element={<Settings />} />
          <Route path="backup" element={<Backup />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </main>
    </div>
  )
}
