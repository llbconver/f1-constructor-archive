import { Link } from 'react-router-dom'
import { CarImage } from '../components/CarImage'
import { Reveal } from '../components/Reveal'
import { cars, carsForTeam, teams } from '../data/catalog'
import { formatName, useLocale, usePageMeta } from '../i18n/locale'

export function HomePage() {
  const { locale, t } = useLocale()
  const currentCars = teams.map((team) => ({ team, car: carsForTeam(team).at(-1)! }))
  const heroCar = currentCars.find(({ team }) => team.id === 'ferrari')!
  usePageMeta(locale === 'zh' ? 'F1 制造商档案' : 'F1 Constructor Archive', t.heroCopy, locale)
  return <>
    <section className="hero page-width">
      <div className="hero-grid"><div className="hero-type"><p className="eyebrow">{t.heroEyebrow}</p><h1>{t.heroTitle.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h1></div><Link className="hero-photo" to={`/${locale}/cars/${heroCar.car.slug}`} style={{ '--team-accent': heroCar.team.accentColor } as React.CSSProperties}><CarImage car={heroCar.car} eager /><span className="hero-photo-label"><b>01</b>{heroCar.car.name}<i>↗</i></span></Link></div>
      <div className="hero-copy"><p>{t.heroCopy}</p><dl className="archive-counts" aria-label={t.archiveSummary}><div><dt>{t.teams}</dt><dd>{teams.length}</dd></div><div><dt>{t.cars}</dt><dd>{cars.length}</dd></div><div><dt>{t.season}</dt><dd>2026</dd></div></dl></div>
    </section>
    <section className="grid-gallery" aria-label="2026 grid"><div className="grid-gallery-track">{currentCars.map(({ team, car }, index) => <Link key={car.id} to={`/${locale}/cars/${car.slug}`} style={{ '--team-accent': team.accentColor } as React.CSSProperties}><CarImage car={car} /><span><b>{String(index + 1).padStart(2, '0')}</b>{formatName(team.currentName, locale)}</span></Link>)}</div></section>
    <section className="team-index page-width" aria-labelledby="grid-title">
      <div className="section-heading"><h2 id="grid-title">{t.currentGrid}</h2><p>{t.gridOrder}</p></div>
      <div className="team-list">{[...teams].sort((a, b) => a.debutYear - b.debutYear).map((team, index) => {
        const featured = carsForTeam(team)
        return <Reveal key={team.id}><Link className="team-row" to={`/${locale}/teams/${team.slug}`} style={{ '--team-accent': team.accentColor } as React.CSSProperties}>
          <span className="team-index-number">{String(index + 1).padStart(2, '0')}</span>
          <span className="team-main"><strong>{formatName(team.currentName, locale)}</strong><small>{team.eras.map((item) => formatName(item.name, locale)).join(' → ')}</small></span>
          <span className="team-meta"><b>{team.debutYear}</b><small>{t.lineageDebut}</small></span><span className="team-meta"><b>{featured.length}</b><small>{t.featuredCars}</small></span><span className="row-arrow" aria-hidden="true">↗</span>
        <CarImage car={featured.at(-1)!} className="team-row-image" /></Link></Reveal>
      })}</div>
    </section>
  </>
}
