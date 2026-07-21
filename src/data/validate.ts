import type { Car, LocalizedName, LocalizedText, Team } from '../types'

const hasLocalizedText = (value: LocalizedText | undefined) => Boolean(value?.en.trim() && value?.zh.trim())
const hasLocalizedName = (value: LocalizedName | undefined) => Boolean(value?.en.trim() && value?.zh?.trim())

export function validateCatalog(teams: Team[], cars: Car[]): string[] {
  const errors: string[] = []
  const unique = (items: string[], label: string) => {
    const seen = new Set<string>()
    for (const item of items) {
      if (seen.has(item)) errors.push(`Duplicate ${label}: ${item}`)
      seen.add(item)
    }
  }

  unique(teams.map((team) => team.id), 'team id')
  unique(teams.map((team) => team.slug), 'team slug')
  unique(cars.map((car) => car.id), 'car id')
  unique(cars.map((car) => car.slug), 'car slug')

  const teamIds = new Set(teams.map((team) => team.id))
  const carIds = new Set(cars.map((car) => car.id))

  for (const team of teams) {
    if (!hasLocalizedName(team.currentName) || !hasLocalizedText(team.description)) errors.push(`Incomplete team translation: ${team.id}`)
    unique(team.eras.map((era) => `${team.id}:${era.id}`), 'era id')
    for (let index = 0; index < team.eras.length; index += 1) {
      const era = team.eras[index]
      if (!hasLocalizedName(era.name) || (era.note && !hasLocalizedText(era.note))) errors.push(`Incomplete era translation: ${team.id}:${era.id}`)
      if (era.to !== null && era.to < era.from) errors.push(`Invalid era range: ${team.id}:${era.id}`)
      const previous = team.eras[index - 1]
      if (previous && era.from < previous.from) errors.push(`Unsorted eras: ${team.id}`)
    }
    for (const carId of team.featuredCarIds) {
      if (!carIds.has(carId)) errors.push(`Missing featured car: ${team.id}:${carId}`)
    }
  }

  for (const car of cars) {
    const team = teams.find((item) => item.id === car.teamId)
    if (!teamIds.has(car.teamId) || !team) errors.push(`Unknown car team: ${car.id}:${car.teamId}`)
    if (team && !team.eras.some((era) => era.id === car.eraId)) errors.push(`Unknown car era: ${car.id}:${car.eraId}`)
    if (!hasLocalizedText(car.summary) || !hasLocalizedName(car.constructor) || car.drivers.some((driver) => !hasLocalizedName(driver))) errors.push(`Incomplete car translation: ${car.id}`)
    if (car.sources.length === 0 || car.sources.some((source) => !source.url || !hasLocalizedText(source.label))) errors.push(`Car has incomplete sources: ${car.id}`)
    const image = car.image
    if (!image || !image.src || !image.sourcePage || !image.author || !image.license || !image.licenseUrl || !hasLocalizedText(image.alt)) errors.push(`Incomplete image attribution: ${car.id}`)
    if (image && !['commons-photo', 'official-media', 'editorial-render'].includes(image.kind)) errors.push(`Invalid image kind: ${car.id}`)
    if (image && !['race', 'test', 'static', 'generated'].includes(image.context)) errors.push(`Invalid image context: ${car.id}`)
    if (image && (!image.rightsStatus || !image.copyrightHolder)) errors.push(`Incomplete image rights: ${car.id}`)
    if (image?.kind === 'commons-photo' && (!image.src.startsWith('https://') || !image.sourcePage.includes('commons.wikimedia.org') || image.rightsStatus !== 'open-license')) errors.push(`Invalid photo source: ${car.id}`)
    if (image?.kind === 'official-media' && (!image.src.startsWith('/images/2026/') || !image.src.endsWith('.webp') || image.rightsStatus !== 'all-rights-reserved' || !image.acquiredAt || !image.fallback || image.license.startsWith('CC'))) errors.push(`Invalid official media image: ${car.id}`)
    if (image?.kind === 'editorial-render' && (!image.src.startsWith('/images/editorial/') || !image.src.endsWith('.webp') || image.context !== 'generated')) errors.push(`Invalid editorial render: ${car.id}`)
    if (car.ongoing && !car.stats.asOf) errors.push(`Ongoing car lacks as-of date: ${car.id}`)
  }

  return errors
}
