import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'
import { NotFound } from './components/NotFound'
import { LocaleProvider, preferredLocale } from './i18n/locale'
import { CarPage } from './pages/CarPage'
import { HomePage } from './pages/HomePage'
import { MethodologyPage } from './pages/MethodologyPage'
import { TeamPage } from './pages/TeamPage'
import type { Locale } from './types'

export function App() {
  const location = useLocation()
  const segment = location.pathname.split('/')[1]
  const locale = segment === 'en' || segment === 'zh' ? segment as Locale : undefined

  if (!locale) {
    const legacyPath = location.pathname === '/' ? '' : location.pathname
    return <Navigate replace to={`/${preferredLocale()}${legacyPath}${location.search}`} />
  }

  return (
    <LocaleProvider locale={locale}>
      <Layout>
        <Routes>
          <Route path="/:locale" element={<HomePage />} />
          <Route path="/:locale/teams/:teamSlug" element={<TeamPage />} />
          <Route path="/:locale/cars/:carSlug" element={<CarPage />} />
          <Route path="/:locale/methodology" element={<MethodologyPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </LocaleProvider>
  )
}
