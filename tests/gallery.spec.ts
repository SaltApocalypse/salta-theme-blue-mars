import { test, expect, type Page } from '@playwright/test'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
test('all built components have an isolated gallery preview, including narrow screens', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.route('**/*', (route) => {
    if (!route.request().url().startsWith('http://127.0.0.1:5181/')) {
      errors.push(route.request().url())
      return route.abort()
    }
    return route.continue()
  })
  const entry = new URL('../dist/index.js', import.meta.url)
  const components = Object.keys(await import(entry.href)).filter((k) => /^[A-Z]/.test(k))
  await page.goto('/')
  const links = await page
    .locator('nav a')
    .evaluateAll((links) => links.map((a) => a.getAttribute('href')!))
  expect(links.length).toBeGreaterThan(0)
  const covered = new Set<string>()
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 820 })
    await expect(page.getByLabel('Reduce motion')).toBeVisible()
    for (const hash of links) {
      await page.goto('/' + hash)
      await expect(page.locator('nav a[aria-current=page]')).toHaveAttribute('href', hash)
      await expect(page.locator('main h1')).toBeVisible()
      await expect(page.locator('main .box').first()).toBeVisible()
      for (const name of await page.locator('.exports code').allTextContents()) covered.add(name)
      expect(await page.evaluate(() => document.documentElement.scrollWidth), hash).toBeLessThanOrEqual(
        width,
      )
    }
  }
  expect(components.filter((name) => !covered.has(name))).toEqual([])
  expect(errors).toEqual([])
  expect(await page.evaluate(() => localStorage.length)).toBe(0)
})
test('live button, JSX, busy, reset and tooltip states', async ({ page }) => {
  await page.goto('/')
  const hire = button(page, 'Hire')
  await page.getByLabel('Variant').selectOption('primary')
  await button(page, 'lg').click()
  await hire.click()
  await expect(page.getByText('Clicks / 1')).toBeVisible()
  await page.getByLabel('Loading').check()
  await expect(hire).toBeDisabled()
  await expect(hire).toHaveAttribute('aria-busy', 'true')
  await expect(page.locator('.snippet code').first()).toContainText(
    'variant="primary" size="lg" loading',
  )
  await button(page, 'Reset').click()
  await expect(hire).toBeEnabled()
  await expect(hire).toHaveAttribute('data-variant', 'secondary')
  await button(page, 'Scan').hover()
  await expect(page.getByRole('tooltip')).toBeVisible()
  await button(page, 'Extract').click()
  await expect(button(page, 'Confirm')).toHaveCSS('border-style', 'solid')
})
test('search, shared edits, dropdown keyboard paths and disabled options', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByLabel('Find component')).toBeVisible()
  await page.keyboard.press('/')
  const search = page.getByLabel('Find component')
  await expect(search).toBeFocused()
  await search.fill('inlineedit')
  await search.press('Enter')
  await expect(page).toHaveURL(/#fields$/)
  const field = page.getByLabel('Callsign', { exact: true })
  await field.fill('Nova')
  await field.press('Enter')
  await expect(page.getByText('Nova', { exact: true })).toBeVisible()
  const dropdown = button(page, 'Server')
  await dropdown.press('ArrowUp')
  await expect(button(page, 'Public')).toBeFocused()
  await expect(button(page, 'Private')).toBeDisabled()
  await page.keyboard.press('Escape')
  await expect(dropdown).toBeFocused()
  await expect(dropdown).toHaveAttribute('aria-expanded', 'false')
})
test('modal closes before stacked windows and focus returns', async ({ page }) => {
  await page.goto('/#windows')
  await button(page, 'Open window').click()
  await button(page, 'Open second window').click()
  await page.getByRole('dialog', { name: 'Details' }).getByRole('button', { name: 'Open modal' }).click()
  await expect(page.getByRole('dialog', { name: 'Confirm changes' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(2)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(button(page, 'Open window')).toBeFocused()
})
test('inactive tabs retain drafts and drawers disclose content', async ({ page }) => {
  await page.goto('/#tabs')
  const draft = page.getByLabel('Draft')
  await draft.fill('Working')
  await page.getByRole('tab', { name: 'Status' }).press('ArrowDown')
  await expect(page.getByRole('tabpanel', { name: 'Log' })).toBeVisible()
  await page.keyboard.press('Home')
  await expect(draft).toHaveValue('Working')
  await page.goto('/#drawers')
  await button(page, 'Notifications').click()
  await expect(page.getByRole('region', { name: 'Activity' })).toBeVisible()
  await button(page, 'Open drawer').click()
  await expect(page.getByRole('complementary', { name: 'Options' })).toBeVisible()
  await button(page, 'Done').click()
  await expect(button(page, 'Open drawer')).toBeEnabled()
})
test('shortcuts reject occupied cells and drops outside the grid', async ({ page }) => {
  await page.goto('/#lists')
  const item = button(page, 'Map')
  await item.dragTo(button(page, 'Settings'))
  await expect(item).toHaveAttribute('data-slot', '0')
  await item.dragTo(page.locator('h1'))
  await expect(item).toHaveAttribute('data-slot', '0')
  await item.dragTo(item.locator('..'), { targetPosition: { x: 10, y: 185 }, force: true })
  await expect(item).toHaveAttribute('data-slot', '3')
  await button(page, 'Reset positions').click()
  await expect(item).toHaveAttribute('data-slot', '0')
})

test('button variants share the same metrics at each size', async ({ page }) => {
  await page.goto('/')
  const preview = button(page, 'Hire')
  const variants = await page.getByLabel('Variant').locator('option').allTextContents()
  for (const [size, height] of [
    ['sm', 30],
    ['md', 38],
    ['lg', 48],
  ] as const) {
    await button(page, size).click()
    const metrics = []
    for (const variant of variants) {
      await page.getByLabel('Variant').selectOption(variant)
      const measurement = await preview.evaluate((el) => {
        const { width, height } = el.getBoundingClientRect()
        const { padding, font, borderWidth } = getComputedStyle(el)
        return { width, height, padding, font, borderWidth }
      })
      expect(measurement.height, variant).toBe(height)
      metrics.push(measurement)
    }
    for (const measurement of metrics) expect(measurement).toEqual(metrics[0])
  }
  const buttons = page.locator('.flow').first().getByRole('button')
  expect(
    await buttons.evaluateAll((nodes) => nodes.map((el) => el.getBoundingClientRect().height)),
  ).toEqual(variants.map(() => 38))
})
