import type { Car, Team } from '../../types'
import { alpineCatalog } from './lineages/alpine'
import { astonMartinCatalog } from './lineages/astonMartin'
import { audiCatalog } from './lineages/audi'
import { cadillacCatalog } from './lineages/cadillac'
import { ferrariCatalog } from './lineages/ferrari'
import { haasCatalog } from './lineages/haas'
import { mclarenCatalog } from './lineages/mclaren'
import { mercedesCatalog } from './lineages/mercedes'
import { racingBullsCatalog } from './lineages/racingBulls'
import { redBullCatalog } from './lineages/redBull'
import { williamsCatalog } from './lineages/williams'

const catalogs = [
  ferrariCatalog,
  mclarenCatalog,
  williamsCatalog,
  haasCatalog,
  cadillacCatalog,
  mercedesCatalog,
  redBullCatalog,
  racingBullsCatalog,
  astonMartinCatalog,
  audiCatalog,
  alpineCatalog,
]

export const teams: Team[] = catalogs.map((catalog) => catalog.team)
export const cars: Car[] = catalogs.flatMap((catalog) => catalog.cars)
export const teamBySlug = new Map(teams.map((team) => [team.slug, team]))
export const carBySlug = new Map(cars.map((car) => [car.slug, car]))
export const carById = new Map(cars.map((car) => [car.id, car]))

export function carsForTeam(team: Team): Car[] {
  return team.featuredCarIds
    .map((id) => carById.get(id))
    .filter((car): car is Car => Boolean(car))
    .sort((a, b) => a.seasons[0] - b.seasons[0])
}
