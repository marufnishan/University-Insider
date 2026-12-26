import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { isValidBackup, uploadImage, useStore } from '../store'
import { Logo } from '../components/Layout'
import { Deadlines, Seo, formatDate, small } from '../components/ui'
import './admin.css'

// Field: [key, label, type, extra]. Extra is the list of choices for select and multi (see options in
// store.jsx), or the number of rows for lines. Types: text, long, lines, number, date, url, image, check, select, multi, country
const F = {
  image: ['image', 'Image', 'image'],
  country: ['country', 'Country', 'country'],
  body: ['body', 'Article text (one paragraph per line)', 'lines'],
}
const SCHEMAS = {
  countries: { label: 'Countries', one: 'country', title: 'name', fields: [
    ['name', 'Country name', 'text'], ['flag', 'Flag', 'image'], ['image', 'Banner image', 'image'], ['intro', 'Short introduction', 'long'], ['overview', 'Overview', 'long'],
    ['why', 'Why study here (one per line)', 'lines'], ['programmes', 'Popular programmes (one per line)', 'lines'], ['admission', 'Admission requirements (one per line)', 'lines'], ['tuition', 'Tuition fees', 'long'],
    ['visa', 'Visa requirements (one per line)', 'lines'], ['process', 'Application steps (one per line)', 'lines'], ['intakes', 'Intakes', 'multi', 'intakes']] },
  universities: { label: 'Universities', one: 'university', title: 'name', fields: [
    ['name', 'University name', 'text'], ['logo', 'Logo', 'image'], ['image', 'Campus photograph', 'image'], F.country, ['city', 'City', 'text'], ['about', 'About', 'long'],
    ['levels', 'Degree levels', 'multi', 'levels'], ['subjects', 'Subjects', 'multi', 'subjects'], ['programmes', 'Programmes (one per line)', 'lines'], ['admission', 'Admission requirements (one per line)', 'lines'],
    ['fee', 'Tuition fee per year (US$)', 'number'], ['ranking', 'World ranking (optional)', 'number'], ['intakes', 'Intakes', 'multi', 'intakes'], ['deadline', 'Application deadline', 'date'], ['applyUrl', 'Official application link', 'url']] },
  news: { label: 'News & embassy updates', one: 'news article', title: 'title', fields: [
    ['title', 'Headline', 'text'], ['category', 'Topic', 'select', 'topics'], F.country, ['date', 'Publication date', 'date'], F.image, ['excerpt', 'Short description', 'long'], F.body] },
  scholarships: { label: 'Scholarships', one: 'scholarship', title: 'title', noFeature: true, fields: [
    ['title', 'Title', 'text'], F.country, ['level', 'Degree level', 'select', 'levels'], ['value', 'Value', 'text'], ['deadline', 'Deadline', 'date'], ['url', 'Official link', 'url'], ['description', 'Description', 'long']] },
  profiles: { label: 'Academic spotlight', one: 'profile', title: 'name', fields: [
    ['name', 'Full name', 'text'], ['photo', 'Photograph', 'image'], ['designation', 'Academic designation', 'text'], ['university', 'University', 'text'], ['field', 'Research field', 'text'], ['bio', 'Short biography', 'long'], ['achievements', 'Achievements (one per line)', 'lines']] },
  guides: { label: 'Study abroad articles', one: 'article', title: 'title', fields: [
    ['title', 'Title', 'text'], ['topic', 'Topic', 'text'], ['date', 'Publication date', 'date'], F.image, ['excerpt', 'Short description', 'long'], F.body] },
  team: { label: 'Our team', one: 'team member', title: 'name', noFeature: true, fields: [
    ['name', 'Full name', 'text'], ['photo', 'Photograph', 'image'], ['role', 'Role', 'text'], ['bio', 'Short introduction', 'long']] },
}
// Pages that edit the site settings: title, introduction, then groups of fields
const SETTINGS = {
  settings: ['Homepage & contact', 'The main banner, breaking news, logo and contact details.', [
  ['Homepage', [['heroTitle', 'Banner headline', 'text'], ['heroText', 'Banner description', 'long'], ['heroImage', 'Banner image', 'image'], ['breaking', 'Breaking news (one per line, empty to hide)', 'lines']]],
  ['Branding', [['logo', 'Logo (for dark backgrounds)', 'image'], ['intro', 'Footer introduction', 'long']]],
  ['Contact information', [['email', 'Email', 'text'], ['phone', 'Phone', 'text'], ['whatsapp', 'WhatsApp number with country code', 'text'], ['address', 'Address', 'text'], ['facebook', 'Facebook link', 'url'], ['instagram', 'Instagram link', 'url'], ['linkedin', 'LinkedIn link', 'url'], ['youtube', 'YouTube link', 'url']]],
  ]],
  pages: ['Page text & photos', 'The wording and pictures that stay the same on each page.', [
    ['About page', [['aboutText', 'Introduction', 'long'], ['mission', 'Mission', 'long'], ['vision', 'Vision', 'long'], ['commitment', 'Commitment (empty to hide)', 'long'], ['objectives', 'Objectives (one per line, as Title: description)', 'lines'], ['aboutImage', 'Banner image', 'image'], ['aboutPhoto', 'Photo beside the mission', 'image']]],
    ['Guidance services on the About page', [['service1', 'Links to countries (as Title: description, empty to hide)', 'long'], ['service2', 'Links to guides', 'long'], ['service3', 'Links to student visa', 'long'], ['service4', 'Links to scholarships', 'long']]],
    ['Contact page', [['contactText', 'Introduction', 'long'], ['contactImage', 'Banner image', 'image']]],
    ['Consultation on the homepage', [['consultTitle', 'Heading', 'text'], ['consultText', 'Text', 'long'], ['consultImage', 'Photo', 'image']]],
    ['Newsletter in the footer', [['newsletterTitle', 'Heading', 'text'], ['newsletterText', 'Text', 'long']]],
    ['Page introductions', [['countriesText', 'Study in Countries', 'long'], ['universitiesText', 'University Directory', 'long'], ['newsText', 'News & Updates', 'long'], ['visaText', 'Student Visa', 'long'], ['spotlightText', 'Academic Spotlight', 'long'], ['resourcesText', 'Student Resources', 'long'], ['visaNotice', 'Visa warning on country and visa pages (empty to hide)', 'long']]],
  ]],
  lists: ['Lists & filters', 'The choices in forms, filters and menus. Put one on each line. Renaming a choice does not change items that already use the old name, so update those too.', [
    ['News', [['topics', 'News topics', 'lines', 8]]],
    ['Universities and forms', [['subjects', 'Subjects', 'lines', 9], ['levels', 'Degree levels', 'lines', 9], ['intakes', 'Intakes', 'lines', 6], ['feeLimits', 'Fee filter steps in US$ (numbers only)', 'lines', 6]]],
  ]],
  legal: ['Legal pages', 'One paragraph per line. Start a line with # to make it a heading.', [
    ['Privacy Policy', [['privacy', 'Text', 'lines', 14]]], ['Terms and Conditions', [['terms', 'Text', 'lines', 14]]], ['Disclaimer', [['disclaimer', 'Text', 'lines', 10]]],
  ]],
}
const REQUIRED = ['name', 'title', 'date', 'country', 'category', 'level', 'heroTitle']
const FAILED = 'Could not save. Check your connection, then sign out and in again if it keeps happening.'

const blank = (type) => (type === 'lines' || type === 'multi' ? [] : type === 'number' ? null : '')
const clean = (values, fields) => {
  const out = { ...values }
  fields.forEach(([k, , t]) => { if (t === 'lines') out[k] = out[k].map((l) => l.trim()).filter(Boolean) })
  return out
}

// Shrinks photos so pages stay fast. SVGs are kept unchanged.
async function shrinkImage(file) {
  if (file.type === 'image/svg+xml') return file
  const img = await createImageBitmap(file)
  const scale = Math.min(1, 1400 / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.width * scale)
  canvas.height = Math.round(img.height * scale)
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('empty image'))), 'image/webp', 0.8)) // webp keeps logo transparency
}

function ImageField({ label, value, onChange }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const upload = async (e) => {
    const input = e.target
    const file = input.files[0]
    if (!file) return
    setBusy(true)
    setError('')
    input.setCustomValidity('Please wait for the image to finish uploading.') // blocks saving the form
    let image
    try { image = await shrinkImage(file) } catch { setError('That file could not be read as an image.') }
    if (image) try { onChange(await uploadImage(image)) } catch (err) { console.error(err); setError('The image could not be uploaded. Please try again.') }
    input.setCustomValidity('')
    input.value = ''
    setBusy(false)
  }
  return (
    <fieldset className="image-field">
      <legend>{label}</legend>
      {value && <img src={value} alt="Current selection" />}
      <div>
        <input type="file" accept="image/*" aria-label={`Upload ${label}`} onChange={upload} />
        <input type="text" aria-label={`${label} address`} placeholder="or paste an image address" value={value} onChange={(e) => onChange(e.target.value)} />
        {value && <button type="button" className="link" onClick={() => onChange('')}>Remove image</button>}
        {busy && <p role="status">Uploading…</p>}
        {error && <p className="error" role="alert">{error}</p>}
      </div>
    </fieldset>
  )
}

function Field({ field: [key, label, type, extra], value, onChange }) {
  const { data, options: choices } = useStore()
  const options = choices[extra]
  const required = REQUIRED.includes(key)
  if (type === 'image') return <ImageField label={label} value={value} onChange={onChange} />
  if (type === 'multi') return (
    <fieldset><legend>{label}</legend><div className="boxes">{options.map((o) => (
      <label key={o}><input type="checkbox" checked={value.includes(o)} onChange={(e) => onChange(options.filter((x) => (x === o ? e.target.checked : value.includes(x))))} />{o}</label>
    ))}</div></fieldset>
  )
  let input
  if (type === 'long') input = <textarea rows="3" value={value} onChange={(e) => onChange(e.target.value)} />
  else if (type === 'lines') input = <textarea rows={extra ?? 5} value={value.join('\n')} onChange={(e) => onChange(e.target.value ? e.target.value.split('\n') : [])} />
  else if (type === 'select' || type === 'country') {
    const opts = type === 'country' ? data.countries.map((c) => [c.id, c.name]) : options.map((o) => [o, o])
    input = <select required={required} value={value} onChange={(e) => onChange(e.target.value)}><option value="">Select</option>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
  } else if (type === 'number') input = <input type="number" min="0" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />
  else input = <input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} />
  return <label>{label}{required && ' *'}{input}</label>
}

const ICONS = {
  dashboard: 'M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z',
  inquiries: 'M4 5h16v11H9l-5 4z',
  news: 'M5 4h14v16H5zM8.5 8h7M8.5 12h7M8.5 16h4',
  countries: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  universities: 'M3 9l9-5 9 5zM5 9v9M10 9v9M14 9v9M19 9v9M3 20h18',
  scholarships: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5',
  profiles: 'M12 4l2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z',
  guides: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14',
  team: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6M18 14a6.5 6.5 0 0 1 3.5 6',
  settings: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  pages: 'M4 5h16v14H4zM4 10h16M10 10v9',
  lists: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  legal: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  backup: 'M12 4v11M8 11l4 4 4-4M4 20h16',
}
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={ICONS[name]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

const Status = ({ item }) => <span className={item.status === 'published' ? 'pill' : 'pill draft'}>{item.status === 'published' ? 'Published' : 'Draft'}</span>

const PUBLIC_PATH = {
  countries: (i) => `/countries/${i.id}`, universities: (i) => `/universities/${i.id}`, news: (i) => `/news/${i.id}`,
  scholarships: (i) => `/resources#${i.id}`, profiles: (i) => `/spotlight/${i.id}`, guides: (i) => `/guides/${i.id}`, team: () => '/about',
}

function Head({ title, text, children }) {
  return <div className="admin-head"><div><h1>{title}</h1>{text && <p>{text}</p>}</div>{children && <div className="head-actions">{children}</div>}</div>
}

function DeleteButton({ label, onDelete }) {
  const [asking, setAsking] = useState(false)
  if (!asking) return <button type="button" className="link danger" onClick={() => setAsking(true)}>Delete<span className="sr"> {label}</span></button>
  return <><button type="button" className="link danger" onClick={onDelete}>Confirm delete</button><button type="button" className="link" onClick={() => setAsking(false)}>Cancel</button></>
}

function Tabs({ options, value, onChange }) {
  return <div className="tabs" role="group" aria-label="Show">{options.map(([key, label, count]) => <button key={key} type="button" aria-pressed={value === key} onClick={() => onChange(key)}>{label} <span>{count}</span></button>)}</div>
}

function Collection({ list }) {
  const { data, save, remove, countryName } = useStore()
  const { label, one, title, noFeature } = SCHEMAS[list]
  const saved = useLocation().state?.saved
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('all')
  const items = data[list]
  const isDraft = (i) => i.status !== 'published'
  const drafts = items.filter(isDraft).length
  const shown = items.filter((i) => (tab === 'all' || isDraft(i) === (tab === 'draft')) && i[title].toLowerCase().includes(query.trim().toLowerCase()))
  const toggle = async (item, change) => setError(await save(list, { ...item, ...change }) ? '' : FAILED)
  const del = async (id) => setError(await remove(list, id) ? '' : FAILED)
  const detail = (i) => [i.category ?? i.topic ?? i.designation ?? i.role ?? i.city, i.country && countryName(i.country), formatDate(i.date ?? i.deadline)].filter(Boolean).join(', ')
  return (
    <>
      <Seo title={`${label} | Admin`} noindex />
      <Head title={label}><Link className="btn" to={`/admin/${list}/new`}>Add {one}</Link></Head>
      {saved && <p className="success" role="status">{saved}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <div className="card flush">
        <div className="toolbar form">
          <Tabs value={tab} onChange={setTab} options={[['all', 'All', items.length], ['published', 'Published', items.length - drafts], ['draft', 'Drafts', drafts]]} />
          <input type="search" placeholder={`Search ${label.toLowerCase()}`} aria-label={`Search ${label.toLowerCase()}`} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        {shown.length > 0 ? (
          <div className="table"><table>
            <thead><tr><th>Name</th><th>Status</th>{!noFeature && <th>Featured</th>}<th>Actions</th></tr></thead>
            <tbody>{shown.map((i) => {
              const picture = i.image || i.photo
              return (
                <tr key={i.id}>
                  <td><div className="item">
                    {picture ? <img src={small(picture)} alt="" loading="lazy" /> : <span className="item-icon"><Icon name={list} /></span>}
                    <div><Link to={`/admin/${list}/${i.id}`}>{i[title]}</Link><p>{detail(i)}</p></div>
                  </div></td>
                  <td><Status item={i} /></td>
                  {!noFeature && <td><input type="checkbox" className="switch" aria-label={`Feature ${i[title]}`} checked={!!i.featured} onChange={(e) => toggle(i, { featured: e.target.checked })} /></td>}
                  <td><div className="row-actions">
                    <button className="link" onClick={() => toggle(i, { status: isDraft(i) ? 'published' : 'draft' })}>{isDraft(i) ? 'Publish' : 'Unpublish'}</button>
                    {!isDraft(i) && <Link className="link" to={PUBLIC_PATH[list](i)}>View<span className="sr"> {i[title]}</span></Link>}
                    <DeleteButton label={i[title]} onDelete={() => del(i.id)} />
                  </div></td>
                </tr>
              )
            })}</tbody>
          </table></div>
        ) : (
          <div className="empty"><Icon name={list} /><p>{items.length ? 'Nothing matches this search or filter.' : 'Nothing here yet.'}</p>{!items.length && <Link className="btn" to={`/admin/${list}/new`}>Add {one}</Link>}</div>
        )}
      </div>
    </>
  )
}

function Editor({ list }) {
  const { id } = useParams()
  const { data, save } = useStore()
  const navigate = useNavigate()
  const { label, one, title, fields, noFeature } = SCHEMAS[list]
  const existing = data[list].find((i) => i.id === id)
  const [values, setValues] = useState(() => ({ featured: false, ...Object.fromEntries(fields.map(([k, , t]) => [k, blank(t)])), ...existing }))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (id !== 'new' && !existing) return <Navigate to={`/admin/${list}`} replace />
  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    const status = e.nativeEvent.submitter?.value === 'draft' ? 'draft' : 'published'
    setBusy(true)
    const ok = await save(list, { ...clean(values, fields), status }, values[title])
    setBusy(false)
    if (ok) navigate(`/admin/${list}`, { state: { saved: `“${values[title]}” ${status === 'draft' ? 'saved as a draft.' : 'is published.'}` } })
    else setError(FAILED)
  }
  const render = (f) => <Field key={f[0]} field={f} value={values[f[0]]} onChange={(v) => setValues((s) => ({ ...s, [f[0]]: v }))} />
  return (
    <>
      <Seo title={`${existing ? 'Edit' : 'Add'} ${one} | Admin`} noindex />
      <Link className="crumb" to={`/admin/${list}`}>Back to {label}</Link>
      <Head title={existing ? `Edit ${one}` : `Add ${one}`} text={existing?.[title]} />
      <form className="form editor" onSubmit={submit}>
        <div className="card fields">{fields.filter(([, , t]) => t !== 'image').map(render)}</div>
        <div className="editor-side">
          {fields.filter(([, , t]) => t === 'image').map(render)}
          <div className="card save-card">
            <h2>Visibility</h2>
            <p>{existing ? <Status item={existing} /> : 'Not saved yet'}</p>
            {!noFeature && <label className="inline"><input type="checkbox" className="switch" checked={!!values.featured} onChange={(e) => setValues((s) => ({ ...s, featured: e.target.checked }))} />Feature on the homepage</label>}
            {error && <p className="error" role="alert">{error}</p>}
            <button className="btn" value="published" disabled={busy}>{busy ? 'Saving…' : existing?.status === 'published' ? 'Save and keep live' : 'Publish'}</button>
            <button className="btn light" value="draft" disabled={busy}>Save as draft</button>
          </div>
        </div>
      </form>
    </>
  )
}

function Settings({ page }) {
  const [title, text, groups] = SETTINGS[page]
  const { data, saveSettings } = useStore()
  const [values, setValues] = useState(data.settings)
  const [msg, setMsg] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const next = clean(values, groups.flatMap(([, f]) => f))
    setMsg('Saving…')
    setMsg(await saveSettings(next) ? 'Changes saved. They are live on the website.' : FAILED)
  }
  return (
    <form className="form settings" onSubmit={submit}>
      <Seo title={`${title} | Admin`} noindex />
      <Head title={title} text={text} />
      {groups.map(([heading, fields]) => (
        <section key={heading} className="card"><h2>{heading}</h2><div className="fields">{fields.map((f) => <Field key={f[0]} field={f} value={values[f[0]]} onChange={(v) => { setMsg(''); setValues((s) => ({ ...s, [f[0]]: v })) }} />)}</div></section>
      ))}
      <div className="save-bar"><button className="btn">Save changes</button><p role="status">{msg}</p></div>
    </form>
  )
}

function Inquiries() {
  const { data, setHandled, remove, refresh } = useStore()
  const [tab, setTab] = useState('open')
  const [error, setError] = useState('')
  const act = async (work) => setError(await work ? '' : FAILED)
  const open = data.inquiries.filter((q) => !q.handled)
  const shown = tab === 'open' ? open : data.inquiries.filter((q) => q.handled)
  return (
    <>
      <Seo title="Student inquiries | Admin" noindex />
      <Head title="Student inquiries" text="Messages from the website’s contact forms."><button className="btn light" onClick={refresh}>Check for new</button></Head>
      {error && <p className="error" role="alert">{error}</p>}
      <Tabs value={tab} onChange={setTab} options={[['open', 'Open', open.length], ['handled', 'Handled', data.inquiries.length - open.length]]} />
      {!shown.length && <div className="card empty"><Icon name="inquiries" /><p>{tab === 'open' ? 'No open inquiries.' : 'No handled inquiries yet.'}</p></div>}
      {shown.map((q) => (
        <article key={q.id} className="card inquiry-item">
          <div className="inquiry-top"><h2>{q.name}</h2><time dateTime={q.date}>{new Date(q.date).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</time></div>
          <p><span className="pill">{q.destination}</span> <span className="pill gold">{q.level}</span></p>
          <p className="message">{q.message}</p>
          <p className="meta"><a href={`mailto:${q.email}`}>{q.email}</a>, {q.phone}</p>
          <div className="row-actions">
            <button className="btn light" onClick={() => act(setHandled(q.id, !q.handled))}>{q.handled ? 'Reopen' : 'Mark as handled'}</button>
            <DeleteButton label={`inquiry from ${q.name}`} onDelete={() => act(remove('inquiries', q.id))} />
          </div>
        </article>
      ))}
      <section className="card">
        <h2>Newsletter subscribers ({data.subscribers.length})</h2>
        {data.subscribers.length ? <ul>{data.subscribers.map((s) => <li key={s.id}>{s.email} <DeleteButton label={s.email} onDelete={() => act(remove('subscribers', s.id))} /></li>)}</ul> : <p>No sign-ups yet.</p>}
      </section>
    </>
  )
}

function Backup() {
  const { data, replaceAll } = useStore()
  const [msg, setMsg] = useState('')
  const [pending, setPending] = useState(null) // { name, content } waiting for confirmation
  const [busy, setBusy] = useState(false)
  // Edits made before the site had a database were kept in the browser under this key.
  const [old] = useState(() => { try { const d = JSON.parse(localStorage.getItem('university-insider:v1')); return isValidBackup(d) ? d : null } catch { return null } })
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
    setMsg('')
    setPending({ name: file.name, content: next })
  }
  const apply = async () => {
    setBusy(true)
    const ok = await replaceAll(pending.content)
    setBusy(false)
    setPending(null)
    setMsg(ok ? 'Content restored. It is live on the website.' : 'The restore did not finish, so some content may be missing or out of date. Please try it again.')
  }
  return (
    <>
      <Seo title="Backup | Admin" noindex />
      <Head title="Backup" text="Keep a copy of your content, or bring one back." />
      <p role="status" className={msg ? 'success' : undefined}>{msg}</p>
      <div className="backup">
        <section className="card"><h2>Download</h2><p>Saves all content, settings and inquiries in one file.</p><button className="btn" onClick={download}>Download backup</button></section>
        <section className="card"><h2>Restore</h2><p>Replaces the website’s content and settings for everyone. Inquiries and subscribers are not changed.</p><label>Restore from file<input type="file" accept="application/json,.json" onChange={restore} /></label></section>
        {old && <section className="card"><h2>Earlier edits</h2><p>This browser still has content you edited before the website had a database.</p><button className="btn light" onClick={() => { setMsg(''); setPending({ name: 'the earlier edits in this browser', content: old }) }}>Use these edits</button></section>}
      </div>
      {pending && <section className="card" role="alertdialog" aria-label="Confirm restore"><h2>Replace the live content?</h2><p>This replaces what visitors see with {pending.name}. Anything added since then is deleted. Download a backup first if you are not sure.</p>
        <div className="row-actions"><button className="link danger" disabled={busy} onClick={apply}>{busy ? 'Restoring…' : 'Yes, replace it'}</button><button className="link" disabled={busy} onClick={() => setPending(null)}>Cancel</button></div></section>}
    </>
  )
}

// What still holds starter content, worked out from the saved data.
const launchSteps = ({ settings: s, team, news, universities, profiles }) => [
  ['Upload your logo', !!s.logo, '/admin/settings'],
  ['Add your email and phone', !/@example\.com$/.test(s.email) && /[1-9]/.test(s.phone), '/admin/settings'],
  ['Add your WhatsApp number', !!s.whatsapp, '/admin/settings'],
  ['Replace the privacy and terms text', [s.privacy, s.terms].every((t) => t.length > 0 && !t[0].startsWith('This is placeholder text')), '/admin/legal'],
  ['Add your team', team.length > 0 && team.every((m) => m.name !== 'Name to be added'), '/admin/team'],
  ['Replace the sample news', news.length > 0 && news.every((n) => !n.id.startsWith('sample-')), '/admin/news'],
  ['Replace the sample universities', universities.length > 0 && universities.every((u) => !/^https?:\/\/example\.com/.test(u.applyUrl)), '/admin/universities'],
  ['Add photos of featured academics', profiles.length > 0 && profiles.every((p) => p.photo), '/admin/profiles'],
]

function Dashboard() {
  const { data } = useStore()
  const open = data.inquiries.filter((q) => !q.handled)
  const drafts = Object.keys(SCHEMAS).flatMap((k) => data[k].filter((i) => i.status !== 'published').map((i) => [k, i]))
  const steps = launchSteps(data)
  const done = steps.filter((s) => s[1]).length
  const recent = [...data.news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4)
  const live = (k) => data[k].filter((i) => i.status === 'published').length
  return (
    <>
      <Seo title="Dashboard | Admin" noindex />
      <Head title="Dashboard" text={new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}>
        <Link className="btn light" to="/admin/universities/new">Add university</Link>
        <Link className="btn" to="/admin/news/new">Add news article</Link>
      </Head>
      <div className="tiles">
        <Link className="main" to="/admin/inquiries"><Icon name="inquiries" /><b>{open.length}</b><span>Open inquiries</span></Link>
        {['universities', 'news', 'countries', 'scholarships'].map((k) => <Link key={k} to={`/admin/${k}`}><Icon name={k} /><b>{live(k)}</b><span>{k === 'news' ? 'News articles' : SCHEMAS[k].label} live</span></Link>)}
      </div>
      <div className="dash">
        <div>
          <section className="card">
            <div className="card-head"><h2>Newest inquiries</h2><Link to="/admin/inquiries">All inquiries</Link></div>
            {open.length ? <ul className="rows">{open.slice(0, 4).map((q) => <li key={q.id}><div><Link to="/admin/inquiries">{q.name}</Link><p className="clip">{q.message}</p></div><span className="pill">{q.destination}</span></li>)}</ul>
              : <p className="quiet">No open inquiries. New messages from the contact form appear here.</p>}
          </section>
          <section className="card">
            <div className="card-head"><h2>Latest news</h2><Link to="/admin/news">All news</Link></div>
            {recent.length ? <ul className="rows">{recent.map((n) => <li key={n.id}>{n.image && <img src={small(n.image)} alt="" loading="lazy" />}<div><Link to={`/admin/news/${n.id}`}>{n.title}</Link><p>{n.category}, {formatDate(n.date)}</p></div><Status item={n} /></li>)}</ul>
              : <p className="quiet">No news articles yet.</p>}
          </section>
          <section className="card">
            <div className="card-head"><h2>Drafts</h2></div>
            {drafts.length ? <ul className="rows">{drafts.slice(0, 5).map(([k, i]) => <li key={k + i.id}><div><Link to={`/admin/${k}/${i.id}`}>{i[SCHEMAS[k].title]}</Link><p>{SCHEMAS[k].label}</p></div></li>)}</ul>
              : <p className="quiet">No unfinished drafts.</p>}
          </section>
        </div>
        <div>
          <section className="card">
            <div className="card-head"><h2>Before you launch</h2><span>{done} of {steps.length} done</span></div>
            <progress value={done} max={steps.length} aria-label="Launch steps completed" />
            <ul className="todo">{steps.map(([text, ok, to]) => <li key={text} className={ok ? 'done' : undefined}><Link to={to}>{text}</Link><span className="sr">{ok ? 'Done' : 'To do'}</span></li>)}</ul>
          </section>
          <section className="card"><div className="card-head"><h2>Next deadlines</h2></div><Deadlines limit={4} /></section>
        </div>
      </div>
    </>
  )
}

function Login() {
  const { signIn } = useStore()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError(await signIn(form.get('email').trim(), form.get('password')))
    setBusy(false)
  }
  return (
    <main className="login"><Seo title="Sign in | Admin" noindex />
      <Logo />
      <form className="form card" onSubmit={submit}>
        <h1>Admin sign in</h1>
        <label>Email address<input name="email" type="email" required autoComplete="username" /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <Link to="/">Back to website</Link>
    </main>
  )
}

export default function Admin() {
  const { user, isAdmin, checkingAccess, failed, refresh, signOut } = useStore()
  if (!user) return <Login />
  if (checkingAccess && failed) return <div className="site-status" role="alert"><p>The admin panel could not load. Please check your connection and try again.</p><button className="btn" onClick={refresh}>Try again</button></div>
  if (checkingAccess) return <p className="loading" role="status">Loading admin…</p>
  if (!isAdmin) return (
    <main className="login"><Seo title="No access | Admin" noindex />
      <Logo />
      <div className="card"><h1>No admin access</h1><p>{user.email} is signed in but has not been approved as an admin.</p><button className="btn" onClick={signOut}>Sign out</button></div>
      <Link to="/">Back to website</Link>
    </main>
  )
  return <Panel />
}

function Panel() {
  const { data, user, signOut } = useStore()
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  useEffect(() => setMenu(false), [pathname])
  const open = data.inquiries.filter((q) => !q.handled).length
  const groups = [
    ['Overview', [['dashboard', 'Dashboard', '/admin'], ['inquiries', 'Student inquiries', '/admin/inquiries', open]]],
    ['Content', ['news', 'countries', 'universities', 'scholarships', 'profiles', 'guides'].map((k) => [k, SCHEMAS[k].label, `/admin/${k}`])],
    ['Website', [...Object.keys(SETTINGS).map((k) => [k, SETTINGS[k][0], `/admin/${k}`]), ['team', SCHEMAS.team.label, '/admin/team'], ['backup', 'Backup', '/admin/backup']]],
  ]
  return (
    <div className="admin">
      <aside>
        <div className="side-top"><Logo /><button className="menu-toggle" aria-expanded={menu} aria-controls="admin-nav" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button></div>
        <nav id="admin-nav" className={menu ? 'open' : undefined} aria-label="Admin">
          {groups.map(([name, items]) => (
            <div key={name}><p>{name}</p>{items.map(([icon, label, to, count]) => <NavLink key={to} to={to} end={to === '/admin'}><Icon name={icon} />{label}{count > 0 && <span className="count-badge">{count}<span className="sr"> open</span></span>}</NavLink>)}</div>
          ))}
        </nav>
      </aside>
      <main>
        <div className="admin-bar"><p>Signed in as {user.email}</p><Link to="/">View website</Link><button className="link" onClick={signOut}>Sign out</button></div>
        <div className="admin-body">
          <Routes>
            <Route index element={<Dashboard />} />
            {Object.keys(SCHEMAS).flatMap((k) => [
              <Route key={k} path={k} element={<Collection key={k} list={k} />} />,
              <Route key={`${k}-edit`} path={`${k}/:id`} element={<Editor key={k} list={k} />} />,
            ])}
            <Route path="inquiries" element={<Inquiries />} />
            {Object.keys(SETTINGS).map((k) => <Route key={k} path={k} element={<Settings key={k} page={k} />} />)}
            <Route path="backup" element={<Backup />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
