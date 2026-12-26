import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_LISTS, DEFAULTS } from './data/defaults'
import { supabase } from './supabase'

// All content comes from Supabase. The database rules in supabase/schema.sql decide who can
// read or change it, so nothing here needs to be trusted. Actions return true when they worked.
const LISTS = ['countries', 'universities', 'news', 'scholarships', 'profiles', 'guides', 'team']
const Ctx = createContext(null)

export const slugify = (s) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item'

export function isValidBackup(d) {
  if (!d || typeof d !== 'object' || !d.settings || typeof d.settings !== 'object') return false
  // Lists added after a backup was made may be missing; replaceAll leaves those alone.
  return LISTS.every((k) => d[k] === undefined || (Array.isArray(d[k]) && d[k].every((i) => i && typeof i.id === 'string')))
}

const toRow = (list, { id, status, ...data }) => ({ list, id, data, status: status === 'published' ? 'published' : 'draft' })
const must = ({ data, error }) => { if (error) throw error; return data }
const worked = async (work) => {
  try { return (await work()) !== false } catch (e) { console.error(e); return false }
}
const byDate = (a, b) => (b.date ?? '').localeCompare(a.date ?? '')

// Saved settings on top of the defaults. The forms and filters cannot work with an empty list.
const withDefaults = (saved) => {
  const settings = { ...DEFAULTS, ...saved }
  Object.keys(DEFAULT_LISTS).forEach((k) => { if (!settings[k]?.length) settings[k] = DEFAULT_LISTS[k] })
  return settings
}

async function load(userId) {
  const [rows, settings, admin] = await Promise.all([
    supabase.from('content').select('list,id,data,status').order('position').order('created_at', { ascending: false }).then(must),
    supabase.from('site_settings').select('data').eq('id', 1).single().then(must),
    userId ? supabase.from('admins').select('user_id').eq('user_id', userId).maybeSingle().then(must) : null,
  ])
  const data = { settings: withDefaults(settings.data), inquiries: [], subscribers: [], ...Object.fromEntries(LISTS.map((l) => [l, []])) }
  rows.forEach((r) => data[r.list]?.push({ ...r.data, id: r.id, status: r.status }))
  if (admin) {
    const newest = (table) => supabase.from(table).select('*').order('created_at', { ascending: false }).then(must)
    const [inquiries, subscribers] = await Promise.all([newest('inquiries'), newest('subscribers')])
    data.inquiries = inquiries.map(({ created_at, ...q }) => ({ ...q, date: created_at }))
    data.subscribers = subscribers.map(({ created_at, ...s }) => ({ ...s, date: created_at }))
  }
  return { data, isAdmin: !!admin, userId }
}

export function StoreProvider({ children }) {
  const [user, setUser] = useState(undefined) // undefined until the saved session has been checked
  const [state, setState] = useState(null)
  const [failed, setFailed] = useState(false)
  const userId = user === undefined ? undefined : user?.id ?? null

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  const refresh = useCallback(async () => {
    setFailed(false)
    try { setState(await load(userId)) } catch (e) { console.error(e); setFailed(true) }
  }, [userId])

  useEffect(() => {
    if (userId === undefined) return
    let current = true
    setFailed(false)
    load(userId).then((s) => current && setState(s), (e) => { console.error(e); if (current) setFailed(true) })
    return () => { current = false }
  }, [userId])

  const value = useMemo(() => {
    if (!state) return null
    const { data } = state
    const update = (list, change) => setState((s) => ({ ...s, data: { ...s.data, [list]: change(s.data[list]) } }))
    const live = (list) => data[list].filter((i) => i.status === 'published')
    // Values already used on items stay available after they are removed from a list.
    const choices = (key, ...used) => [...new Set([...data.settings[key], ...used.flat()])].filter(Boolean)
    return {
      data,
      user,
      isAdmin: state.isAdmin,
      checkingAccess: state.userId !== userId,
      failed,
      live: {
        countries: live('countries'),
        universities: live('universities'),
        news: live('news').sort(byDate),
        profiles: live('profiles'),
        team: live('team'),
        scholarships: live('scholarships'),
        guides: live('guides').sort(byDate),
      },
      options: {
        topics: choices('topics', data.news.map((n) => n.category)),
        subjects: choices('subjects', data.universities.flatMap((u) => u.subjects)),
        levels: choices('levels', data.universities.flatMap((u) => u.levels), data.scholarships.map((s) => s.level)),
        intakes: choices('intakes', data.universities.flatMap((u) => u.intakes), data.countries.flatMap((c) => c.intakes)),
      },
      countryName: (id) => data.countries.find((c) => c.id === id)?.name ?? 'International',

      // Visitors
      sendInquiry: ({ name, email, phone, destination, level, message }) => worked(() =>
        supabase.from('inquiries').insert({ name, email, phone, destination, level, message }).then(must)),
      subscribe: (email) => worked(async () => {
        const { error } = await supabase.from('subscribers').insert({ email })
        if (error && error.code !== '23505') throw error // 23505: already on the list
      }),

      // Admins. Selecting the changed row back shows whether the database really allowed the change.
      save: (list, item, label) => worked(async () => {
        if (item.id) {
          const { data: values, status } = toRow(list, item)
          const done = await supabase.from('content').update({ data: values, status }).eq('list', list).eq('id', item.id).select('id').then(must)
          if (!done.length) return false
          update(list, (items) => items.map((i) => (i.id === item.id ? item : i)))
          return true
        }
        const base = slugify(label)
        let id = base
        for (let n = 2; id === 'new' || data[list].some((i) => i.id === id); n++) id = `${base}-${n}`
        const first = await supabase.from('content').select('position').eq('list', list).order('position').limit(1).then(must)
        await supabase.from('content').insert({ ...toRow(list, { ...item, id }), position: (first[0]?.position ?? 1) - 1 }).then(must)
        update(list, (items) => [{ ...item, id }, ...items])
        return true
      }),
      setHandled: (id, handled) => worked(async () => {
        const done = await supabase.from('inquiries').update({ handled }).eq('id', id).select('id').then(must)
        if (!done.length) return false
        update('inquiries', (items) => items.map((i) => (i.id === id ? { ...i, handled } : i)))
        return true
      }),
      remove: (list, id) => worked(async () => {
        const query = LISTS.includes(list) ? supabase.from('content').delete().eq('list', list) : supabase.from(list).delete()
        const done = await query.eq('id', id).select('id').then(must)
        if (!done.length) return false
        update(list, (items) => items.filter((i) => i.id !== id))
        return true
      }),
      saveSettings: (settings) => worked(async () => {
        const done = await supabase.from('site_settings').update({ data: settings }).eq('id', 1).select('id').then(must)
        if (!done.length) return false
        setState((s) => ({ ...s, data: { ...s.data, settings: withDefaults(settings) } }))
        return true
      }),
      // Restores content and settings. Inquiries and subscribers are never touched.
      replaceAll: async (next) => {
        const ok = await worked(async () => {
          const lists = LISTS.filter((l) => next[l])
          const rows = lists.flatMap((l) => next[l].map((i, position) => ({ ...toRow(l, i), position })))
          if (rows.length) await supabase.from('content').upsert(rows).then(must)
          await supabase.from('site_settings').upsert({ id: 1, data: { ...data.settings, ...next.settings } }).then(must)
          for (const l of lists) {
            const extra = data[l].filter((i) => !next[l].some((n) => n.id === i.id)).map((i) => i.id)
            if (extra.length) await supabase.from('content').delete().eq('list', l).in('id', extra).then(must)
          }
        })
        await refresh()
        return ok
      },
      refresh,
      signIn: async (email, password) => {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        return error ? (error.code === 'invalid_credentials' ? 'That email and password do not match.' : 'Could not sign in. Please try again in a moment.') : ''
      },
      signOut: () => supabase.auth.signOut({ scope: 'local' }),
    }
  }, [state, user, userId, failed, refresh])

  if (!value) return (
    <div className="site-status" role="status">
      {failed ? <><p>The website could not load. Please check your connection and try again.</p><button className="btn" onClick={refresh}>Try again</button></> : <p>Loading…</p>}
    </div>
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)

// Uploads an image and returns its public address.
export async function uploadImage(blob) {
  const ext = { 'image/svg+xml': 'svg', 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg' }[blob.type] ?? 'webp'
  const path = `${crypto.randomUUID()}.${ext}`
  const bucket = supabase.storage.from('media')
  must(await bucket.upload(path, blob, { contentType: blob.type, cacheControl: '31536000' }))
  return bucket.getPublicUrl(path).data.publicUrl
}
