import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { searchSite, searchWords } from '../search'
import { small } from './ui'

const LIMIT = 6

function Highlight({ text, query }) {
  const words = searchWords(query).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  // Splitting on a captured group puts the matches at the odd positions.
  return text.split(new RegExp(`(${words.join('|')})`, 'i')).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))
}

export default function SearchBox({ initial }) {
  const { live } = useStore()
  const navigate = useNavigate()
  const [text, setText] = useState(initial)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const q = text.trim()
  const results = useMemo(() => searchSite(live, q), [live, q])
  const all = { to: `/search?q=${encodeURIComponent(q)}` }
  const options = results.length ? [...results.slice(0, LIMIT), all] : []
  const show = open && !!q

  const go = (to) => {
    setOpen(false)
    setActive(-1)
    if (to !== all.to) setText('')
    navigate(to)
  }
  const onKeyDown = (e) => {
    if (e.key === 'Escape' && show) {
      e.preventDefault() // keep the typed text
      setOpen(false)
      setActive(-1)
    } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && options.length) {
      e.preventDefault()
      const n = options.length
      setOpen(true)
      setActive(e.key === 'ArrowDown' ? (active + 1) % n : active <= 0 ? n - 1 : active - 1)
    }
  }
  const option = (i) => ({
    id: `search-option-${i}`, role: 'option', 'aria-selected': active === i, onPointerMove: () => setActive(i), onClick: () => go(options[i].to),
  })

  return (
    <form className="site-search" role="search" onSubmit={(e) => { e.preventDefault(); if (q) go(show && options[active] ? options[active].to : all.to) }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setOpen(false); setActive(-1) } }}>
      <input type="search" name="q" value={text} placeholder="Search countries, universities, news" aria-label="Search the website" autoComplete="off"
        role="combobox" aria-autocomplete="list" aria-expanded={show && options.length > 0} aria-controls="search-options" aria-activedescendant={show && active >= 0 ? `search-option-${active}` : undefined}
        onChange={(e) => { setText(e.target.value); setOpen(true); setActive(-1) }} onFocus={() => setOpen(true)} onClick={() => setOpen(true)} onKeyDown={onKeyDown} />
      <button aria-label="Search"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M9 15A6 6 0 1 0 9 3a6 6 0 0 0 0 12zM13.5 13.5 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
      {/* Keeping focus in the input stops the list closing before a click lands. */}
      <div className="suggestions" hidden={!show} onMouseDown={(e) => e.preventDefault()}>
        <ul id="search-options" role="listbox" aria-label="Suggestions" hidden={!options.length}>
          {show && results.slice(0, LIMIT).map((r, i) => (
            <li key={r.type + r.to} {...option(i)}>
              {r.image ? <img src={r.flag ? r.image : small(r.image)} alt="" className={r.flag ? 'flag' : undefined} /> : <span className="initial" aria-hidden="true">{r.title[0]}</span>}
              <span className="name"><Highlight text={r.title} query={q} /></span>
              <span className="type">{r.type}</span>
            </li>
          ))}
          {show && options.length > 0 && <li className="all" {...option(options.length - 1)}>{results.length === 1 ? 'See the 1 result' : `See all ${results.length} results`} for “{q}”</li>}
        </ul>
        {show && !options.length && <p>Nothing matches “{q}”. Try a country, a subject or a university name.</p>}
      </div>
      <span className="sr" role="status">{show ? (results.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'No results') : ''}</span>
    </form>
  )
}
