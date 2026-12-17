// Draws the social preview: public/og.html at 1200x630, at twice the pixels, into public/og.png.
// The track is drawn from the handbook's own data, so the image follows steps.ts and map.ts.
// Run with `npm run og` after changing the steps, the tool steps or the tokens; commit the png.
import { readFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { STEPS, TOOL_STEPS } from '../src/data/steps.ts'
import { MAP } from '../src/data/map.ts'
import { SPRITES } from '../src/data/sprites.ts'

const root = new URL('..', import.meta.url)
const page_ = new URL('public/og.html', root)
const out = fileURLToPath(new URL('public/og.png', root))
const tokens = await readFile(new URL('src/styles/tokens.css', root), 'utf8')

const seam = STEPS.filter((s) => s.phase === MAP.gates.after).at(-1)
if (!seam) throw new Error(`No step in the phase the gates follow: ${MAP.gates.after}`)

const OG = {
  steps: STEPS.map((s) => s.n),
  tool: [...TOOL_STEPS],
  seamAfter: seam.n,
  bunny: SPRITES.bunny.replace('<svg ', '<svg width="32" height="32" '),
}

// Playwright's own browser if it is downloaded (`npx playwright install chromium`), else the
// Chrome already on the machine.
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }))
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.addInitScript((og) => { window.OG = og }, OG)
  await page.goto(pathToFileURL(fileURLToPath(page_)).href, { waitUntil: 'networkidle' })
  await page.addStyleTag({ content: tokens })
  await page.evaluate(() => document.fonts.ready)
  const missing = await page.evaluate(() =>
    ['700 72px Poppins', '500 20px Inter', '700 18px "JetBrains Mono"'].filter((f) => !document.fonts.check(f)),
  )
  if (missing.length) throw new Error(`Fonts did not load: ${missing.join(', ')}`)
  const overflow = await page.evaluate(() => document.querySelector('h1').getBoundingClientRect().right - (1200 - 72))
  if (overflow > 0) throw new Error(`The title runs ${Math.ceil(overflow)}px past the margin`)
  if (errors.length) throw new Error(`The page had errors: ${errors.join(' | ')}`)
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } })
  console.log(`Wrote ${out}`)
} finally {
  await browser.close()
}
