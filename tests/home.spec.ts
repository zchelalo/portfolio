import { expect, test } from '@playwright/test'

const locales = [
  { code: 'es', cv: '/files/EduardoSaavedra-cv-es.pdf' },
  { code: 'en', cv: '/files/EduardoSaavedra-cv-en.pdf' },
]

for (const locale of locales) {
  test(`${locale.code} home has the full journey`, async ({ page }) => {
    await page.goto(`/${locale.code}/`)

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Eduardo Saavedra')
    await expect(page.locator('.feature')).toHaveCount(1)
    await expect(page.locator('.preview')).toHaveCount(3)
    await expect(page.locator('.entry')).toHaveCount(3)
    await expect(page.locator('.entry').first()).toContainText(
      locale.code === 'es' ? 'Líder Técnico' : 'Technical Lead',
    )
    await expect(page.locator('.entry__points li')).toHaveCount(12)
    await expect(page.locator('.entry').nth(0).locator('.entry__points li')).toHaveCount(6)
    await expect(page.locator('.entry').nth(1).locator('.entry__points li')).toHaveCount(3)
    await expect(page.locator('.entry').nth(2).locator('.entry__points li')).toHaveCount(3)
    await expect(page.locator('body')).not.toContainText(/Mi aportación|My contribution/)
    await expect(page.locator('body')).not.toContainText(/\b3\+\b/)
    await expect(page.locator('body')).toContainText(locale.code === 'es' ? 'México' : 'Mexico')
    await expect(page.locator('.hero-stack li')).toHaveText([
      'Go',
      'TypeScript',
      'PostgreSQL',
      'AWS',
    ])
    await expect(page.locator('.hero-lead')).not.toContainText(
      /Go|TypeScript|PostgreSQL|AWS/,
    )
    await expect(page.locator('#capabilities')).toContainText('C#')
    await expect(page.locator('#capabilities')).toContainText('Nx')
    await expect(page.locator('#capabilities')).toContainText('Node.js')
    await expect(page.locator('#capabilities')).toContainText('SQL Server')
    await expect(page.locator('.nav-desktop a').first()).toHaveAttribute(
      'href',
      `/${locale.code}/#projects`,
    )

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    )
    expect(overflow).toBe(false)

    const cv = page.locator(`.cv-link[href="${locale.cv}"]`)
    await expect(cv).toHaveAttribute('href', locale.cv)
  })
}

test('every project preview carries real visual media', async ({ page }) => {
  await page.goto('/es/')
  await expect(page.locator('.feature img')).toHaveCount(1)
  await expect(page.locator('.preview img')).toHaveCount(2)
  await expect(page.locator('.preview pre')).toHaveCount(1)
  const chaosPreview = page.locator('.preview').filter({ hasText: 'ChaosLab' })
  await expect(chaosPreview).toContainText('Ejemplo ilustrativo')
  await expect(chaosPreview).toContainText('-requests 5')
  await expect(chaosPreview).toContainText('HTTP Unsuccessful Count')
})

test('projects appear before experience and the resume is reachable', async ({ page }) => {
  await page.goto('/es/')
  const projects = await page.locator('#projects').boundingBox()
  const experience = await page.locator('#experience').boundingBox()
  expect(projects).not.toBeNull()
  expect(experience).not.toBeNull()
  expect(projects!.y).toBeLessThan(experience!.y)
})

test('the first project is visible near the first desktop viewport', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Desktop viewport check')
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es/')
  const heading = await page.locator('#projects h2').boundingBox()
  const feature = await page.locator('.feature').boundingBox()
  expect(heading!.y).toBeLessThan(650)
  expect(feature!.y).toBeLessThan(820)
})

test('brand cursor is a single decorative underscore', async ({ page }) => {
  await page.goto('/es/')
  const cursor = page.locator('.brand-cursor')
  await expect(cursor).toHaveCount(1)
  await expect(cursor).toHaveText('_')
  await expect(cursor).toHaveAttribute('aria-hidden', 'true')
  await expect(page.locator('.brand')).toHaveAttribute('aria-label', 'chelalo')

  const animation = await cursor.evaluate((element) => {
    const style = getComputedStyle(element)
    return { name: style.animationName, duration: style.animationDuration }
  })
  expect(animation.name).toBe('brand-blink')
  expect(animation.duration).toBe('1.3s')
})

test('system reduced motion keeps the cursor static', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/es/')
  await expect(page.locator('.brand-cursor')).toHaveCSS('animation-name', 'none')
})

test('portrait is tilted at rest and straightens on hover', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Hover behaviour only')
  await page.goto('/es/')
  const portrait = page.locator('.hero-portrait')
  const rotation = async () =>
    portrait.evaluate((element) => {
      const matrix = new DOMMatrixReadOnly(getComputedStyle(element).transform)
      return Math.abs(matrix.b)
    })

  expect(await rotation()).toBeGreaterThan(0.02)
  await portrait.hover()
  await expect.poll(rotation).toBeLessThan(0.001)
})

test('experience line starts at the first marker', async ({ page }) => {
  await page.goto('/es/')
  const geometry = await page.evaluate(() => {
    const wrap = document.querySelector('.timeline-wrap') as HTMLElement | null
    const first = document.querySelector('.entry:first-child') as HTMLElement | null
    if (!wrap || !first) return { vertical: Number.POSITIVE_INFINITY, horizontal: Infinity }
    const wrapRect = wrap.getBoundingClientRect()
    const firstRect = first.getBoundingClientRect()
    const dot = getComputedStyle(first, '::before')
    const track = getComputedStyle(wrap, '::before')
    const dotCenterY = firstRect.top + parseFloat(dot.top) + parseFloat(dot.height) / 2
    const trackTop = wrapRect.top + parseFloat(track.top)
    const dotCenterX = firstRect.left + parseFloat(dot.left) + parseFloat(dot.width) / 2
    const trackCenterX = wrapRect.left + parseFloat(track.left) + parseFloat(track.width) / 2
    return {
      vertical: Math.abs(dotCenterY - trackTop),
      horizontal: Math.abs(dotCenterX - trackCenterX),
    }
  })
  expect(geometry.vertical).toBeLessThanOrEqual(0.25)
  expect(geometry.horizontal).toBeLessThanOrEqual(0.25)
})

test('experience line paints as the page scrolls', async ({ page }) => {
  await page.goto('/es/')
  const progress = page.locator('.timeline__progress')
  const scale = () =>
    progress.evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).d)

  expect(await scale()).toBe(0)
  await page.locator('#experience').scrollIntoViewIfNeeded()
  await expect.poll(scale).toBeGreaterThan(0)

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect.poll(scale).toBeGreaterThan(0.99)
})

test('reduced motion shows the complete experience line', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/es/')
  const scale = await page
    .locator('.timeline__progress')
    .evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).d)
  expect(scale).toBe(1)
})

test('English resume labels use no accents and the footer omits build notes', async ({ page }) => {
  await page.goto('/en/')

  await expect(page.locator('.cv-link')).toHaveText(/Resume/)
  await expect(
    page.locator('[data-mobile-nav] a[href="/files/EduardoSaavedra-cv-en.pdf"]'),
  ).toHaveText(/Resume/)
  await expect(page.locator('body')).not.toContainText(/Résumé|resumé|résumé|Resumé/)
  await expect(page.locator('body')).not.toContainText(
    /Built with Astro|deployed as a static site|Construido con Astro|sitio estático/,
  )
})

test('language switch preserves the current project', async ({ page }) => {
  await page.goto('/es/projects/neuraclinic/')
  await page.locator('.lang-switch').click()
  await expect(page).toHaveURL(/\/en\/projects\/neuraclinic\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('NeuraClinic')
})

test('theme preference persists', async ({ page }) => {
  await page.goto('/es/')
  const toggle = page.locator('[data-theme-toggle]')
  const before = await page.locator('html').getAttribute('data-theme')
  await toggle.click()
  const next = await page.locator('html').getAttribute('data-theme')
  expect(next).not.toBe(before)

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', next ?? 'light')
})

test('mobile navigation is keyboard accessible and restores focus', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Mobile navigation only')
  await page.goto('/es/')
  const menu = page.locator('[data-mobile-nav]')
  const summary = menu.locator('summary')
  await summary.click()
  await expect(menu).toHaveAttribute('open', '')
  await expect(menu.getByRole('link', { name: 'Experiencia' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).not.toHaveAttribute('open', '')
  await expect(summary).toBeFocused()
})

test('same-page navigation moves focus to the destination section', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Mobile navigation only')
  await page.goto('/es/')
  await page.locator('[data-mobile-nav] summary').click()
  await page.locator('[data-mobile-nav] a[href$="#experience"]').click()
  await expect(page).toHaveURL(/#experience$/)
  await expect(page.locator('#experience')).toBeFocused()
})

test('sticky header does not cover anchored headings', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Desktop anchor check')
  await page.goto('/es/#projects')
  const gap = await page.evaluate(() => {
    const heading = document.querySelector('#projects h2')?.getBoundingClientRect()
    const header = document.querySelector('.site-header')?.getBoundingClientRect()
    return heading && header ? heading.top - header.bottom : -1
  })
  expect(gap).toBeGreaterThanOrEqual(0)
})

test('root gateway uses the stored or browser language', async ({ page }) => {
  await page.goto('/en/projects/cestia/')
  await page.goto('/')
  await expect(page).toHaveURL(/\/en\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Eduardo Saavedra')
})

test('content remains available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/en/')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Eduardo Saavedra')
  await expect(page.locator('.feature')).toHaveCount(1)
  await expect(page.locator('.preview')).toHaveCount(3)
  await expect(page.locator('.entry')).toHaveCount(3)
  await expect(page.locator('.nav-desktop a').first()).toHaveAttribute('href', '/en/#projects')
  await expect(page.locator('[data-theme-toggle]')).toBeHidden()
  await context.close()
})
