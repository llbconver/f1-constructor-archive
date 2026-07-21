import { Link, useParams } from 'react-router-dom'
import { CarImage } from '../components/CarImage'
import { NotFound } from '../components/NotFound'
import { Reveal } from '../components/Reveal'
import { carsForTeam, teamBySlug } from '../data/catalog'
import { formatName, localize, useLocale, usePageMeta } from '../i18n/locale'

export function TeamPage() {
  const { teamSlug } = useParams()
  const { locale, t } = useLocale()
  const team = teamSlug ? teamBySlug.get(teamSlug) : undefined
  usePageMeta(team ? `${formatName(team.currentName, locale)} · F1 Constructor Archive` : t.notFoundTitle, team ? localize(team.description, locale) : t.notFoundTitle, locale)
  if (!team) return <NotFound />
  const featured = carsForTeam(team)
  return <div style={{ '--team-accent': team.accentColor } as React.CSSProperties}>
    <section className="team-hero page-width"><Link className="back-link" to={`/${locale}`}>← {t.allTeams}</Link><p className="eyebrow">{t.entryLineage} · {team.debutYear}—{t.present}</p><h1>{formatName(team.currentName, locale)}</h1><p className="team-description">{localize(team.description, locale)}</p></section>
    <section className="lineage-section page-width" aria-labelledby="lineage-title"><div className="section-heading"><h2 id="lineage-title">{t.lineage}</h2><p>{t.lineageRule}</p></div><ol className="lineage-strip">{team.eras.map((item) => <li key={item.id}><span className="lineage-years">{item.from}—{item.to ?? t.now}</span><strong>{formatName(item.name, locale)}</strong>{item.note && <p>{localize(item.note, locale)}</p>}</li>)}</ol></section>
    <section className="timeline-section page-width" aria-labelledby="cars-title"><div className="section-heading"><h2 id="cars-title">{t.selectedCars}</h2><p>{t.milestones(featured.length)}</p></div><ol className="car-timeline">{featured.map((car, index) => <li key={car.id}><Reveal><Link className="timeline-car" to={`/${locale}/cars/${car.slug}`}><div className="timeline-marker"><span>{car.seasons[0]}</span><b>{String(index + 1).padStart(2, '0')}</b></div><CarImage car={car} /><div className="timeline-copy"><span className="car-era">{formatName(team.eras.find((item) => item.id === car.eraId)!.name, locale)}</span><h3>{car.name}</h3><p>{localize(car.summary, locale)}</p><span className="text-link">{t.openRecord} ↗</span></div></Link></Reveal></li>)}</ol></section>
  </div>
}
