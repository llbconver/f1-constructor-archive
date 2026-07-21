export type Locale = 'en' | 'zh'

export interface LocalizedText {
  en: string
  zh: string
}

export interface LocalizedName {
  en: string
  zh?: string
}

export interface PersonName extends LocalizedName {}

export interface SourceLink {
  label: LocalizedText
  url: string
  kind: 'official' | 'reference' | 'image'
}

export interface ImageAsset {
  kind: 'commons-photo' | 'official-media' | 'editorial-render'
  context: 'race' | 'test' | 'static' | 'generated'
  src: string
  sourcePage: string
  author: string
  license: string
  licenseUrl: string
  rightsStatus: 'open-license' | 'all-rights-reserved' | 'archive-editorial'
  copyrightHolder: string
  acquiredAt?: string
  alt: LocalizedText
  objectPosition?: string
  fallback?: ImageAsset
}

export interface LineageEra {
  id: string
  name: LocalizedName
  from: number
  to: number | null
  note?: LocalizedText
}

export interface Team {
  id: string
  slug: string
  currentName: LocalizedName
  accentColor: string
  debutYear: number
  description: LocalizedText
  eras: LineageEra[]
  featuredCarIds: string[]
}

export interface CarStats {
  races?: number
  wins?: number
  poles?: number
  constructorsTitles?: number
  driversTitles?: number
  asOf?: string
}

export interface Car {
  id: string
  slug: string
  name: string
  seasons: number[]
  teamId: string
  eraId: string
  constructor: LocalizedName
  engine: string
  drivers: PersonName[]
  summary: LocalizedText
  stats: CarStats
  ongoing: boolean
  image: ImageAsset
  sources: SourceLink[]
}

export interface LineageCatalog {
  team: Team
  cars: Car[]
}
