import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/locale'

export function NotFound() {
  const { locale, t } = useLocale()
  return <section className="not-found page-width"><p className="eyebrow">{t.notFoundEyebrow}</p><h1>{t.notFoundTitle}</h1><Link className="text-link" to={`/${locale}`}>{t.returnTeams}</Link></section>
}
