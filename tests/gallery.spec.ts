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
test('keyboard hints render as individual keycaps in the gallery and preview', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.search kbd')).toHaveText('/')
  await page.keyboard.press('/')
  await page.getByLabel('Find component').fill('Kbd')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#feedback$/)
  const keys = page.locator('main kbd')
  await expect(keys).toHaveText(['/', 'Enter', 'Esc'])
  await expect(keys.first()).toHaveCSS('border-bottom-width', '2px')
  await expect(keys.first()).toHaveCSS(
    'height',
    await keys.last().evaluate((el) => getComputedStyle(el).height),
  )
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
test('TabRail mirrors the strip and keeps drafts when retracted to the edge', async ({ page }) => {
  await page.goto('/#tabs')
  const draft = page.getByLabel('Draft')
  await draft.fill('Remember me')
  await page.getByLabel('Tabs on right').check()
  const strip = page.getByRole('tablist', { name: 'Preview' })
  expect((await strip.boundingBox())!.x).toBeGreaterThan((await draft.boundingBox())!.x)
  await page.getByLabel('Docked').check()
  await expect(draft).toBeHidden()
  const right = (await strip.boundingBox())!.x
  await page.getByLabel('Keep dock on left').check()
  await expect.poll(async () => (await strip.boundingBox())!.x).toBeLessThan(right - 100)
  const stripes = () => strip.evaluate((el) => getComputedStyle(el, '::before').display)
  expect(await stripes()).not.toBe('none')
  await page.getByLabel('Rail decorations').uncheck()
  expect(await stripes()).toBe('none')
  await page.getByLabel('Rail decorations').check()
  await page.getByLabel('Auto-hide tabs').check()
  const handle = button(page, 'Open preview')
  await expect(strip).toBeHidden()
  await handle.press('Enter')
  await expect(page.getByRole('tab', { name: 'Status' })).toBeFocused()
  expect((await strip.boundingBox())!.x).toBeGreaterThan((await draft.boundingBox())!.x)
  await expect(draft).toHaveValue('Remember me')
  await page.keyboard.press('Escape')
  await expect(handle).toBeFocused()
  await handle.hover()
  await expect(draft).toBeVisible()
  await page.mouse.move(5, 5)
  await expect(handle).toBeVisible()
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

test('plain copy shows temporary feedback only on success and selects text on denial', async ({
  page,
}) => {
  await page.goto('/#fields')
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (value: string) => {
          document.body.dataset.copied = value
        },
      },
    }),
  )
  const copy = button(page, 'Copy plain reference')
  await copy.click()
  await expect(page.locator('body')).toHaveAttribute('data-copied', 'BMO-02')
  await expect(button(page, 'Copied')).toBeVisible()
  await expect(copy).toBeVisible()
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await copy.click()
  await expect(button(page, 'Copied')).toHaveCount(0)
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe('BMO-02')
})

test('selection cards toggle independently with a sliding indicator and fixed content', async ({
  page,
}) => {
  await page.goto('/#lists')
  const signals = button(page, 'Signals')
  const mark = signals.locator('span[aria-hidden=true] > span')
  const initial = await signals.boundingBox()
  await expect(mark).toHaveCSS('opacity', '0')
  await expect(mark).toHaveCSS('transition-property', /transform/)
  await signals.click()
  await expect(signals).toHaveAttribute('aria-pressed', 'true')
  await expect(button(page, 'Route')).toHaveAttribute('aria-pressed', 'true')
  await expect(mark).toHaveCSS('opacity', '1')
  expect(await signals.boundingBox()).toEqual(initial)
  await page.keyboard.press('Space')
  await expect(mark).toHaveCSS('opacity', '0')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(mark).toHaveCSS('transition-duration', '0s')
})

test('tour follows targets, stays on screen and restores focus', async ({ page }) => {
  await page.goto('/#tour')
  const dialog = page.getByRole('dialog', { name: 'Station tour' })
  const start = button(page, 'Start tour')
  await start.click()
  await expect(dialog).toContainText('Link status')
  await expect(button(page, 'Back')).toBeDisabled()
  await expect(button(page, 'Next')).toBeFocused()
  await expect(dialog.locator('[data-tour-spotlight]')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toContainText('Send a signal')
  await page.setViewportSize({ width: 390, height: 680 })
  await expect(dialog.locator('[data-tour-card]')).toBeInViewport({ ratio: 1 })
  await button(page, 'Back').click()
  await expect(dialog).toContainText('Link status')
  await page.keyboard.press('Escape')
  await expect(start).toBeFocused()
  await expect(page.getByText('Tour skipped')).toBeVisible()
  await start.click()
  await button(page, 'Next').click()
  await button(page, 'Next').click()
  await expect(dialog.locator('[data-tour-spotlight]')).toBeHidden()
  await button(page, 'Finish').click()
  await expect(page.getByText('Tour complete')).toBeVisible()
  await expect(start).toBeFocused()
})

test('tour hint lets the real target handle the action', async ({ page }) => {
  await page.goto('/#tour')
  await button(page, 'Guide action').click()
  const hint = page.getByRole('status', { name: 'Relay guide' })
  await expect(hint).toContainText('Transmit a signal')
  await expect(hint.locator('[data-tour-spotlight]')).toBeVisible()
  await expect(hint.getByRole('button')).toHaveCount(0)
  await button(page, 'Send signal').click()
  await expect(hint).toHaveCount(0)
  await expect(page.getByText('Signal sent')).toBeVisible()
})

test('抽屉内容使用主题动效并遵循减少动态效果设置', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#drawers')
  await button(page, 'Open drawer').click()
  const content = page.locator('aside [data-salta-motion="content"]')
  await expect(content).toHaveCSS('animation-name', /content-in/)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(content).toHaveCSS('animation-name', 'none')
  await expect(content).toBeVisible()
})
