import { expect, test } from '@playwright/test'
import { cars, teams } from '../src/data/catalog'

async function expectNoHorizontalOverflow(page: Parameters<typeof test>[0]['page']) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true)
}

test('English and Chinese core journeys are reachable', async ({ page }) => {
  await page.goto('/#/en')
  await expect(page.getByRole('heading', { name: /Eleven teams/ })).toBeVisible()
  await expect(page.locator('.team-row')).toHaveCount(11)
  await expectNoHorizontalOverflow(page)

  await page.locator('.team-row[href$="/teams/mercedes"]').click()
  await expect(page.getByRole('heading', { name: 'Mercedes', level: 1 })).toBeVisible()
  await page.getByRole('link', { name: /Mercedes W17/ }).click()
  await expect(page.getByText('Season in progress')).toBeVisible()
  await expect(page.getByText('Official media image', { exact: true })).toBeVisible()
  await expect(page.getByText('Copyright remains with the original rights holder')).toBeVisible()
  await expect(page.getByText(/As of 21 July 2026/)).toBeVisible()

  await page.getByRole('button', { name: 'Switch to Chinese' }).click()
  await expect(page).toHaveURL(/#\/zh\/cars\/mercedes-w17/)
  await expect(page.getByText('赛季进行中')).toBeVisible()
  await expect(page.getByText(/乔治·拉塞尔 George Russell/)).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.lang)).toBe('zh-CN')

  await page.goto('/#/zh/methodology')
  await expect(page.getByRole('heading', { name: /一张精选地图/ })).toBeVisible()
  await expect(page.getByText(/编辑渲染/)).toBeVisible()
  await expectNoHorizontalOverflow(page)
})

test('all 11 teams and all 96 localized car detail routes render', async ({ page }) => {
  for (const locale of ['en', 'zh'] as const) {
    for (const team of teams) {
      await page.goto(`/#/${locale}/teams/${team.slug}`)
      await expect(page.locator('h1')).toBeVisible()
      await expect(page.locator('.timeline-car')).toHaveCount(team.featuredCarIds.length)
    }
    for (const car of cars) {
      await page.goto(`/#/${locale}/cars/${car.slug}`)
      await expect(page.getByRole('heading', { name: car.name, level: 1 })).toBeVisible()
      await expect(page.getByRole('heading', { name: locale === 'en' ? 'Sources' : '资料来源' })).toBeVisible()
      await expect(page.locator('.record-visual img, .record-visual [data-testid="image-fallback"]')).toHaveCount(1)
    }
  }
})

test('legacy routes preserve the resource and use the saved language', async ({ page }) => {
  await page.goto('/#/zh')
  await expect(page.getByRole('heading', { name: /十一支车队/ })).toBeVisible()

  await page.goto('/#/teams/mercedes')
  await expect(page).toHaveURL(/#\/zh\/teams\/mercedes/)
  await expect(page.getByRole('heading', { name: '梅赛德斯 Mercedes' })).toBeVisible()

  await page.goto('/#/cars/ferrari-f2004')
  await expect(page).toHaveURL(/#\/zh\/cars\/ferrari-f2004/)
  await expect(page.getByRole('heading', { name: 'Ferrari F2004' })).toBeVisible()
})

test('320px layouts keep the longest lineage and details inside the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await page.goto('/#/zh/teams/aston-martin')
  await expect(page.getByRole('heading', { name: '阿斯顿·马丁 Aston Martin' })).toBeVisible()
  await expectNoHorizontalOverflow(page)

  await page.goto('/#/zh/cars/mercedes-w17')
  await expectNoHorizontalOverflow(page)
  await page.goto('/#/en/cars/ferrari-f2004')
  await expectNoHorizontalOverflow(page)
})
