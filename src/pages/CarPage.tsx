import { Link, useParams } from 'react-router-dom'
import { CarImage } from '../components/CarImage'
import { NotFound } from '../components/NotFound'
import { carBySlug, carsForTeam, teams } from '../data/catalog'
import { formatName, localize, useLocale, usePageMeta } from '../i18n/locale'

export function CarPage() {
  const { carSlug } = useParams()
  const { locale, t } = useLocale()
  const car = carSlug ? carBySlug.get(carSlug) : undefined
  usePageMeta(car ? `${car.name} · F1 Constructor Archive` : t.notFoundTitle, car ? localize(car.summary, locale) : t.notFoundTitle, locale)
  if (!car) return <NotFound />
  const team = teams.find((item) => item.id === car.teamId)!
  const teamCars = carsForTeam(team)
  const index = teamCars.findIndex((item) => item.id === car.id)
  const previous = teamCars[index - 1]
  const next = teamCars[index + 1]
  const era = team.eras.find((item) => item.id === car.eraId)!
  const stats = [[t.races, car.stats.races], [t.wins, car.stats.wins], [t.poles, car.stats.poles], [t.constructorsTitles, car.stats.constructorsTitles], [t.driversTitles, car.stats.driversTitles]].filter(([, value]) => value !== undefined)

  return <article className="car-record" style={{ '--team-accent': team.accentColor } as React.CSSProperties}>
    <header className="record-header page-width"><Link className="back-link" to={`/${locale}/teams/${team.slug}`}>← {formatName(team.currentName, locale)}</Link><div className="record-title-row"><div><p className="eyebrow">{formatName(era.name, locale)} · {car.seasons.join(', ')}</p><h1>{car.name}</h1></div>{car.ongoing && <span className="status-badge">{t.seasonInProgress}</span>}</div></header>
    <section className="record-visual"><div className="record-image-frame"><CarImage car={car} eager /><div className="telemetry-rail" aria-hidden="true"><span>DRS</span><span>2026</span><span>V.MAX</span></div></div><div className="image-credit page-width"><span className={`asset-kind asset-kind-${car.image.kind}`}>{car.image.kind === 'official-media' ? t.officialMedia : car.image.kind === 'commons-photo' ? t.photo : t.editorialRender}</span><p>{car.image.author} · {car.image.copyrightHolder} · <a href={localizedInternalUrl(car.image.sourcePage, locale)} target={car.image.sourcePage.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{t.source}</a>{car.image.acquiredAt && <> · {t.acquired} {formatDate(car.image.acquiredAt, locale)}</>}</p>{car.image.kind === 'official-media' && <p className="rights-note">{t.rightsReserved}</p>}</div></section>
    <section className="record-body page-width"><div className="record-story"><p className="lead">{localize(car.summary, locale)}</p><dl className="spec-list"><div><dt>{t.constructor}</dt><dd>{formatName(car.constructor, locale)}</dd></div><div><dt>{t.powerUnit}</dt><dd>{car.engine}</dd></div><div><dt>{t.drivers}</dt><dd>{car.drivers.map((driver) => formatName(driver, locale)).join(' · ')}</dd></div><div><dt>{t.lineageEra}</dt><dd>{formatName(era.name, locale)}</dd></div></dl></div><aside className="record-stats" aria-label={t.carStatistics}><h2>{car.ongoing ? t.status2026 : t.seasonRecord}</h2>{car.ongoing ? <p>{t.provisional}</p> : <dl>{stats.map(([label, value]) => <div key={String(label)}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}{car.stats.asOf && <p className="as-of">{t.asOf} {formatDate(car.stats.asOf, locale)}</p>}</aside></section>
    <section className="sources page-width" aria-labelledby="sources-title"><h2 id="sources-title">{t.sources}</h2><ol>{car.sources.map((source) => <li key={`${source.url}-${source.kind}`}><span>{source.kind === 'official' ? t.official : source.kind === 'reference' ? t.reference : t.imageKind}</span><a href={localizedInternalUrl(source.url, locale)} target={source.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{localize(source.label, locale)} ↗</a></li>)}</ol></section>
    <nav className="record-pagination page-width" aria-label={t.adjacentCars}>{previous ? <Link to={`/${locale}/cars/${previous.slug}`}><small>{t.previous}</small><strong>← {previous.name}</strong></Link> : <span />}{next ? <Link to={`/${locale}/cars/${next.slug}`} className="next"><small>{t.next}</small><strong>{next.name} →</strong></Link> : <span />}</nav>
  </article>
}

function localizedInternalUrl(value: string, locale: 'en' | 'zh') {
  return value.startsWith('/') ? `#/${locale}${value}` : value
}

function formatDate(value: string, locale: 'en' | 'zh') {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}
