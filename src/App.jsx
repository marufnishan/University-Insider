import { lazy, Suspense, useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import { Countries, Country, Visa } from './pages/Countries'
import { Universities, University } from './pages/Universities'
import { News, Article, Resources, Guide } from './pages/Articles'
import { Spotlight, Profile } from './pages/Spotlight'
import { About, Contact, Legal, NotFound, Search } from './pages/Info'

const Admin = lazy(() => import('./admin/Admin'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/admin/*" element={<Suspense fallback={<p className="loading">Loading admin…</p>}><Admin /></Suspense>} />
        <Route element={<Layout><Outlet /></Layout>}>
          <Route index element={<Home />} />
          <Route path="countries" element={<Countries />} />
          <Route path="countries/:id" element={<Country />} />
          <Route path="universities" element={<Universities />} />
          <Route path="universities/:id" element={<University />} />
          <Route path="news" element={<News />} />
          <Route path="news/:id" element={<Article />} />
          <Route path="visa" element={<Visa />} />
          <Route path="spotlight" element={<Spotlight />} />
          <Route path="spotlight/:id" element={<Profile />} />
          <Route path="resources" element={<Resources />} />
          <Route path="guides/:id" element={<Guide />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="search" element={<Search />} />
          <Route path="privacy" element={<Legal page="privacy" />} />
          <Route path="terms" element={<Legal page="terms" />} />
          <Route path="disclaimer" element={<Legal page="disclaimer" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
