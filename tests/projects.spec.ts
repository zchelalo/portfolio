import { expect, test } from '@playwright/test'

const projectPages = [
  { locale: 'es', slug: 'neuraclinic' },
  { locale: 'en', slug: 'neuraclinic' },
  { locale: 'es', slug: 'comledge' },
  { locale: 'en', slug: 'comledge' },
  { locale: 'es', slug: 'cestia' },
  { locale: 'en', slug: 'cestia' },
  { locale: 'es', slug: 'chaoslab' },
  { locale: 'en', slug: 'chaoslab' },
]

for (const project of projectPages) {
  test(`${project.locale}/${project.slug} renders a complete case study`, async ({ page }) => {
    const response = await page.goto(`/${project.locale}/projects/${project.slug}/`)
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      new RegExp(project.slug, 'i'),
    )
    await expect(page.locator('.project-hook')).toBeVisible()
    await expect(page.locator('.project-meta')).toBeVisible()
    await expect(page.locator('.project-figure')).toHaveCount(1)
    await expect(page.locator('body')).not.toContainText(/Mi aportación|My contribution/)

    const headings = page.locator('.prose h2')
    const headingCount = await headings.count()
    expect(headingCount).toBeGreaterThanOrEqual(5)
    for (let index = 0; index < headingCount; index += 1) {
      await expect(headings.nth(index)).toBeVisible()
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    )
    expect(overflow).toBe(false)
  })
}

test('project index lists four visual cards', async ({ page }) => {
  await page.goto('/es/projects/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proyectos')
  await expect(page.locator('.preview')).toHaveCount(4)
  await expect(page.locator('.preview img')).toHaveCount(3)
  await expect(page.locator('.preview pre')).toHaveCount(1)
  const back = await page.locator('.back-link').boundingBox()
  const heading = await page.getByRole('heading', { level: 1 }).boundingBox()
  expect(heading!.y).toBeGreaterThan(back!.y)
})

test('gallery frames align and preserve image proportions', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Two-column gallery layout only')
  await page.goto('/es/projects/neuraclinic/')
  const frames = page.locator('.gallery-group').first().locator('.shot__frame')
  await expect(frames).toHaveCount(2)

  const boxes = await frames.evaluateAll((elements) =>
    elements.map((element) => {
      const box = element.getBoundingClientRect()
      const image = element.querySelector('img')
      return {
        height: Math.round(box.height),
        width: Math.round(box.width),
        fit: image ? getComputedStyle(image).objectFit : '',
      }
    }),
  )

  expect(new Set(boxes.map((box) => box.height)).size).toBe(1)
  expect(new Set(boxes.map((box) => box.width)).size).toBe(1)
  expect(new Set(boxes.map((box) => box.fit))).toEqual(new Set(['contain']))
})

test('case study closing keeps one separator above the footer', async ({ page }) => {
  await page.goto('/es/projects/neuraclinic/')
  expect(
    await page.locator('.pager').evaluate((el) => getComputedStyle(el).borderTopWidth),
  ).toBe('1px')
  expect(
    await page.locator('.site-footer').evaluate((el) => getComputedStyle(el).borderTopWidth),
  ).toBe('1px')
})

test('Cestia mobile gallery uses four, two and one columns', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Responsive column check runs once')
  await page.goto('/es/projects/cestia/')

  const grid = page
    .locator('.gallery-group')
    .filter({ hasText: 'En móvil' })
    .locator('.shots')

  const columns = async () =>
    grid.evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.split(' ').filter(Boolean).length,
    )

  expect(await columns()).toBe(4)
  await page.setViewportSize({ width: 768, height: 900 })
  expect(await columns()).toBe(2)
  await page.setViewportSize({ width: 390, height: 844 })
  expect(await columns()).toBe(1)

  const frames = await grid.locator('.shot__frame').evaluateAll((elements) =>
    elements.map((element) => {
      const box = element.getBoundingClientRect()
      return { width: Math.round(box.width), height: Math.round(box.height) }
    }),
  )
  expect(new Set(frames.map((frame) => frame.width)).size).toBe(1)
  expect(frames[0]!.height).toBeGreaterThan(frames[0]!.width)
})

test('NeuraClinic gallery is keyboard operable and restores focus', async ({ page }) => {
  await page.goto('/es/projects/neuraclinic/')
  const openers = page.locator('[data-gallery-open]')
  await expect(openers).toHaveCount(12)

  const first = openers.first()
  await first.click()
  const dialog = page.locator('[data-gallery-dialog]')
  await expect(dialog).toBeVisible()
  await expect(page.locator('[data-gallery-counter]')).toHaveText('1 / 12')

  await page.keyboard.press('ArrowRight')
  await expect(page.locator('[data-gallery-counter]')).toHaveText('2 / 12')

  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(first).toBeFocused()
})

test('gallery openers keep a direct image link without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/es/projects/neuraclinic/')
  const href = await page.locator('[data-gallery-open]').first().getAttribute('href')
  expect(href).toMatch(/landing[^/?#]*\.png/)
  await context.close()
})

test('NeuraClinic mobile gallery uses viewport-sized captures', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Image ratio check runs once')
  await page.goto('/es/projects/neuraclinic/')

  const group = page.locator('.gallery-group').filter({ hasText: 'En móvil' })
  const images = group.locator('img')
  await group.scrollIntoViewIfNeeded()
  await expect
    .poll(() =>
      images.evaluateAll((elements) =>
        elements.every((element) => {
          const image = element as HTMLImageElement
          return image.complete && image.naturalWidth > 0
        }),
      ),
    )
    .toBe(true)

  const ratios = await images.evaluateAll((elements) =>
    elements.map((element) => {
      const image = element as HTMLImageElement
      return image.naturalHeight / image.naturalWidth
    }),
  )
  expect(ratios.every((ratio) => ratio < 2.5)).toBe(true)
})

test('NeuraClinic is presented as a production application', async ({ page }) => {
  for (const [locale, status] of [
    ['es', 'En producción'],
    ['en', 'In production'],
  ]) {
    await page.goto(`/${locale}/projects/neuraclinic/`)
    await expect(page.locator('.project-meta')).toContainText(status)
    await expect(page.locator('body')).not.toContainText(/Landing en producción|Landing in production/)
  }

  await page.goto('/es/')
  await expect(page.locator('.feature')).toContainText('En producción')
})

test('NeuraClinic opens with a clinical workflow capture', async ({ page }) => {
  await page.goto('/es/projects/neuraclinic/')
  const hero = page.locator('.project-media img')
  await expect(hero).toHaveAttribute('alt', 'Expediente de una paciente ficticia en NeuraClinic')
  await expect(hero).toHaveAttribute('src', /record/)
})

test('Comledge publishes its public source and internal status', async ({ page }) => {
  for (const [locale, status] of [
    ['es', 'Herramienta interna'],
    ['en', 'Internal tool'],
  ]) {
    await page.goto(`/${locale}/projects/comledge/`)
    await expect(page.locator('.project-meta')).toContainText(status)
    const links = await page.locator('.project-links a').evaluateAll((items) =>
      items.map((item) => item.getAttribute('href')),
    )
    expect(links).toEqual(['https://github.com/zchelalo/comledge'])
    await expect(page.locator('[data-gallery-open]')).toHaveCount(12)
  }

  await page.goto('/es/projects/comledge/')
  const external = await page.locator('article a[href^="http"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')),
  )
  expect(external).toEqual(['https://github.com/zchelalo/comledge'])
})

test('Cestia is archived with its source and captures', async ({ page }) => {
  for (const [locale, status] of [
    ['es', 'Proyecto archivado'],
    ['en', 'Archived project'],
  ]) {
    await page.goto(`/${locale}/projects/cestia/`)
    await expect(page.locator('.project-meta')).toContainText(status)
    const links = await page.locator('.project-links a').evaluateAll((items) =>
      items.map((item) => item.getAttribute('href')),
    )
    expect(links).toEqual(['https://github.com/zchelalo/cestia'])
    await expect(page.locator('.prose')).toContainText(
      locale === 'es' ? 'no calcula deudas' : 'does not calculate debts',
    )
    await expect(page.locator('[data-gallery-open]')).toHaveCount(12)
    await expect(page.locator('.project-media img')).toHaveCount(1)
  }

  await page.goto('/es/')
  await expect(page.locator('.preview').filter({ hasText: 'Cestia' })).toContainText(
    'Proyecto archivado',
  )
  await page.goto('/es/projects/')
  await expect(page.locator('.preview').filter({ hasText: 'Cestia' })).toContainText(
    'Proyecto archivado',
  )
})

test('Cestia publishes real local captures instead of an interface mockup', async ({ page }) => {
  await page.goto('/es/projects/cestia/')
  await expect(page.locator('[data-gallery-open]')).toHaveCount(12)
  await expect(page.locator('.project-media img')).toHaveCount(1)
  await expect(page.locator('body')).not.toContainText('Representación de interfaz')
  await expect(page.locator('.prose')).toContainText('entorno local')
})

test('ChaosLab documents its concurrent worker pool', async ({ page }) => {
  await page.goto('/en/projects/chaoslab/')
  await expect(page.locator('.prose')).toContainText('Available today')
  await expect(page.locator('.prose')).toContainText('Conceptual')
  await expect(page.locator('.prose')).toContainText(/worker pool/i)
  await expect(page.locator('.project-figure')).toContainText('Bounded worker pool')
  await expect(page.locator('.project-figure')).toContainText('HTTP client: 2 s, no redirects')
  await expect(page.locator('.project-figure')).not.toContainText('1 MB, no redirects')
  await expect(page.locator('.project-figure')).toContainText('does not measure the response body')
  await expect(page.locator('.project-meta')).toContainText('Working')
  await expect(page.locator('body')).not.toContainText(/not exposed|internal layer/i)
  await expect(page.locator('.prose')).not.toContainText('github.com')
  await expect(page.locator('.terminal__note')).toContainText('Illustrative')
  await expect(page.locator('.terminal')).toContainText('-workers')

  await page.goto('/es/projects/chaoslab/')
  await expect(page.locator('.project-figure')).toContainText('Cliente HTTP: 2 s, sin redirects')
  await expect(page.locator('.project-figure')).not.toContainText('1 MB, sin redirects')
  await expect(page.locator('.project-figure')).toContainText('no mide el cuerpo')
  await expect(page.locator('.aside-stack__points')).toContainText(
    'lectura de 1 MB cuando se mide el cuerpo',
  )
})

test('technical figures expose readable text, not images', async ({ page }) => {
  await page.goto('/es/projects/neuraclinic/')
  const figure = page.locator('.project-figure')
  await expect(figure.locator('svg, img')).toHaveCount(0)
  await expect(figure).toContainText('Outbox + relay')
  await expect(figure).toContainText('RabbitMQ')
})

test('case study anchors stay stable', async ({ page }) => {
  await page.goto('/es/projects/neuraclinic/')
  for (const id of ['contexto', 'problema', 'enfoque', 'arquitectura', 'decisiones']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }
})

test('no private employer names are published', async ({ page }) => {
  for (const path of ['/es/', '/en/', '/es/projects/', '/en/projects/']) {
    await page.goto(path)
    await expect(page.locator('body')).not.toContainText(
      /COEN|NGX Networks|Under Apps Systems/,
    )
  }
})
