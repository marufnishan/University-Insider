import { createContext, useContext, useMemo, useState } from 'react'
import { seed } from './data/seed'

// All content lives in localStorage for now. To move to a real backend, replace
// load/persist and the actions below with API calls; pages only use useStore().
const KEY = 'university-insider:v1'
const Ctx = createContext(null)

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return saved ? { ...seed, ...saved, settings: { ...seed.settings, ...saved.settings } } : seed
  } catch {
    return seed
  }
}

export const slugify = (s) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item'

export function isValidBackup(d) {
  if (!d || typeof d !== 'object' || !d.settings || typeof d.settings !== 'object') return false
  return Object.keys(seed).filter((k) => k !== 'settings')
    // Lists added after a backup was made may be missing; replaceAll fills them in.
    .every((k) => d[k] === undefined || (Array.isArray(d[k]) && d[k].every((i) => i && typeof i.id === 'string')))
}

export function StoreProvider({ children }) {
  const [data, setData] = useState(load)

  const value = useMemo(() => {
    // Returns false when the browser refuses the write (usually: storage full).
    const commit = (next) => {
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        return false
      }
      setData(next)
      return true
    }
    const live = (list) => data[list].filter((i) => i.status === 'published')
    return {
      data,
      live: {
        countries: live('countries'),
        universities: live('universities'),
        news: live('news').sort((a, b) => b.date.localeCompare(a.date)),
        profiles: live('profiles'),
        team: live('team'),
        scholarships: live('scholarships'),
        guides: live('guides').sort((a, b) => b.date.localeCompare(a.date)),
      },
      countryName: (id) => data.countries.find((c) => c.id === id)?.name ?? 'International',
      save(list, item, label) {
        if (item.id) return commit({ ...data, [list]: data[list].map((i) => (i.id === item.id ? item : i)) })
        const base = slugify(label)
        let id = base
        for (let n = 2; data[list].some((i) => i.id === id); n++) id = `${base}-${n}`
        return commit({ ...data, [list]: [{ ...item, id }, ...data[list]] })
      },
      remove: (list, id) => commit({ ...data, [list]: data[list].filter((i) => i.id !== id) }),
      saveSettings: (settings) => commit({ ...data, settings }),
      replaceAll: (next) => commit({ ...seed, ...next, settings: { ...seed.settings, ...next.settings } }),
      reset: () => commit(seed),
    }
  }, [data])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)
