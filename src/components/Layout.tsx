import { useEffect } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useLocale } from '../i18n/locale'

export function Layout({ children }: { children: React.ReactNode }) {
  const { locale, t } = useLocale()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  const switchLanguage = () => {
    const next = locale === 'en' ? 'zh' : 'en'
    const path = location.pathname.replace(/^\/(en|zh)(?=\/|$)/, `/${next}`)
    navigate(`${path}${location.search}`, { replace: true })
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <header className="site-header">
        <Link className="wordmark" to={`/${locale}`} aria-label={t.homeLabel}>
          <span>F1</span><span>Constructor Archive</span>
        </Link>
        <div className="header-actions">
          <nav aria-label={t.primaryNav}>
            <NavLink to={`/${locale}`} end>{t.teams}</NavLink>
            <NavLink to={`/${locale}/methodology`}>{t.methodology}</NavLink>
          </nav>
          <button className="language-switch" type="button" onClick={switchLanguage} aria-label={t.languageAria}>{t.language}</button>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer className="site-footer"><p>{t.footer}</p><p>{t.snapshot}</p></footer>
    </div>
  )
}
