import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { cars, carsForTeam, teams } from './catalog'
import { validateCatalog } from './validate'

describe('catalog', () => {
  it('contains the planned current grid and car count', () => {
    expect(teams).toHaveLength(11)
    expect(cars).toHaveLength(48)
  })

  it('passes bilingual catalog and image validation', () => {
    expect(validateCatalog(teams, cars)).toEqual([])
  })

  it('sorts every team timeline chronologically', () => {
    for (const team of teams) {
      const years = carsForTeam(team).map((car) => car.seasons[0])
      expect(years).toEqual([...years].sort((a, b) => a - b))
    }
  })

  it('dates every ongoing record and provides official media with an editorial fallback', () => {
    const ongoing = cars.filter((car) => car.ongoing)
    expect(ongoing).toHaveLength(11)
    expect(ongoing.every((car) => car.stats.asOf === '2026-07-21')).toBe(true)
    expect(ongoing.every((car) => car.image.kind === 'official-media')).toBe(true)
    expect(ongoing.every((car) => car.image.fallback?.kind === 'editorial-render')).toBe(true)
  })

  it('references every local editorial render as a WebP asset', () => {
    for (const car of cars.flatMap((item) => [item, ...(item.image.fallback ? [{ ...item, image: item.image.fallback }] : [])]).filter((item) => item.image.kind === 'editorial-render')) {
      expect(car.image.src).toMatch(/^\/images\/editorial\/.+\.webp$/)
    }
  })

  it('ships every referenced editorial render at 1600 by 900 pixels', () => {
    const directory = join(process.cwd(), 'public/images/editorial')
    const files = new Set(readdirSync(directory))
    for (const car of cars.flatMap((item) => [item, ...(item.image.fallback ? [{ ...item, image: item.image.fallback }] : [])]).filter((item) => item.image.kind === 'editorial-render')) {
      const filename = car.image.src.split('/').pop()!
      expect(files.has(filename)).toBe(true)
      const buffer = readFileSync(join(directory, filename))
      const vp8x = buffer.indexOf(Buffer.from('VP8X'))
      const vp8 = buffer.indexOf(Buffer.from('VP8 '))
      if (vp8x >= 0) {
        expect([1 + buffer.readUIntLE(vp8x + 8, 3), 1 + buffer.readUIntLE(vp8x + 11, 3)]).toEqual([1600, 900])
      } else {
        expect(vp8).toBeGreaterThanOrEqual(0)
        expect([buffer.readUInt16LE(vp8 + 14) & 0x3fff, buffer.readUInt16LE(vp8 + 16) & 0x3fff]).toEqual([1600, 900])
      }
    }
  })

  it('ships every 2026 official media image at 1600 by 900 pixels', () => {
    const directory = join(process.cwd(), 'public/images/2026')
    for (const car of cars.filter((item) => item.image.kind === 'official-media')) {
      const buffer = readFileSync(join(directory, car.image.src.split('/').pop()!))
      const vp8x = buffer.indexOf(Buffer.from('VP8X'))
      const vp8 = buffer.indexOf(Buffer.from('VP8 '))
      if (vp8x >= 0) expect([1 + buffer.readUIntLE(vp8x + 8, 3), 1 + buffer.readUIntLE(vp8x + 11, 3)]).toEqual([1600, 900])
      else expect([buffer.readUInt16LE(vp8 + 14) & 0x3fff, buffer.readUInt16LE(vp8 + 16) & 0x3fff]).toEqual([1600, 900])
    }
  })
})
