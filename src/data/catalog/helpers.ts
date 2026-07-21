import type { Car, CarStats, ImageAsset, LineageEra, LocalizedName, LocalizedText, PersonName, SourceLink, Team } from '../../types'
import { F1_TEAMS, FORIX, SEASON_AS_OF, STATS_F1 } from './constants'
import { imageAssets } from './images'

export const text = (en: string, zh: string): LocalizedText => ({ en, zh })
export const named = (en: string, zh?: string): LocalizedName => ({ en, zh })
export const person = (en: string, zh?: string): PersonName => ({ en, zh })

export const era = (id: string, en: string, zh: string | undefined, from: number, to: number | null, note?: LocalizedText): LineageEra => ({
  id,
  name: named(en, zh),
  from,
  to,
  note,
})

export function team(
  id: string,
  currentName: LocalizedName,
  accentColor: string,
  debutYear: number,
  description: LocalizedText,
  eras: LineageEra[],
  featuredCarIds: string[],
): Team {
  return { id, slug: id, currentName, accentColor, debutYear, description, eras, featuredCarIds }
}

const official = (label: LocalizedText, url = F1_TEAMS): SourceLink => ({ label, url, kind: 'official' })
const reference = (label: LocalizedText, url = STATS_F1): SourceLink => ({ label, url, kind: 'reference' })

function archiveSources(teamSlug: string): SourceLink[] {
  return [
    official(text('Formula 1 team profile', 'Formula 1 车队资料'), `${F1_TEAMS}/${teamSlug}`),
    reference(text('StatsF1 archive', 'StatsF1 历史数据库')),
    reference(text('8W / Forix motorsport archive', '8W / Forix 赛车运动档案'), FORIX),
  ]
}

function imageSource(image: ImageAsset): SourceLink {
  return {
    label: image.kind === 'commons-photo'
      ? text('Wikimedia Commons image and license', 'Wikimedia Commons 图片与许可')
      : image.kind === 'official-media'
        ? text('Official media image source', '官方媒体图片来源')
        : text('Editorial render methodology', '编辑渲染方法说明'),
    url: image.sourcePage,
    kind: 'image',
  }
}

interface CarInput {
  id: string
  name: string
  season: number
  teamId: string
  eraId: string
  constructor: LocalizedName
  engine: string
  drivers: PersonName[]
  summary: LocalizedText
  stats?: CarStats
  teamSlug?: string
}

export function car(input: CarInput): Car {
  const image = imageAssets[input.id]
  const teamSlug = input.teamSlug ?? (input.teamId === 'red-bull' ? 'red-bull-racing' : input.teamId)
  return {
    id: input.id,
    slug: input.id,
    name: input.name,
    seasons: [input.season],
    teamId: input.teamId,
    eraId: input.eraId,
    constructor: input.constructor,
    engine: input.engine,
    drivers: input.drivers,
    summary: input.summary,
    stats: input.stats ?? {},
    ongoing: false,
    image,
    sources: [...archiveSources(teamSlug), imageSource(image)],
  }
}

interface OngoingInput extends Omit<CarInput, 'season' | 'stats'> {}

export function ongoing(input: OngoingInput): Car {
  const image = imageAssets[input.id]
  const teamSlug = input.teamSlug ?? (input.teamId === 'red-bull' ? 'red-bull-racing' : input.teamId)
  return {
    id: input.id,
    slug: input.id,
    name: input.name,
    seasons: [2026],
    teamId: input.teamId,
    eraId: input.eraId,
    constructor: input.constructor,
    engine: input.engine,
    drivers: input.drivers,
    summary: input.summary,
    stats: { asOf: SEASON_AS_OF },
    ongoing: true,
    image,
    sources: [
      official(text('Official 2026 team profile', '2026 官方车队资料'), `${F1_TEAMS}/${teamSlug}`),
      imageSource(image),
    ],
  }
}
