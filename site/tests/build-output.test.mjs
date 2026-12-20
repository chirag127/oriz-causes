// Build-output check for the shared kit shell (owner decision 2026-12-20).
// Run after `pnpm exec astro build --base /causes`: `pnpm test`.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8')
const pages = { home: read('index.html'), notFound: read('404.html') }

const headerOf = (html) => html.match(/<header data-oriz-header[\s\S]*?<\/header>/)?.[0] ?? ''

for (const [name, html] of Object.entries(pages)) {
  test(`${name}: kit header with ghost nav, no pills, nothing sticky`, () => {
    const header = headerOf(html)
    assert.ok(header, 'kit header is missing')
    assert.doesNotMatch(header, /rounded-full/)
    assert.doesNotMatch(html, /\bsticky\b/)
    assert.match(header, /href="\/causes\/"/, 'header links to the section home')
  })

  test(`${name}: kit sidebar with Causes links`, () => {
    assert.match(html, /<nav aria-label="Sidebar"/)
    assert.match(html, /data-oriz-sidebar-heading[^>]*>Causes</)
  })

  test(`${name}: kit footer says AGPL-3.0-or-later, Cookies link, no MIT`, () => {
    const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? ''
    assert.match(footer, /AGPL-3\.0-or-later/)
    assert.match(footer, /href="\/legal\/cookies\/"[^>]*>Cookies</)
    assert.doesNotMatch(html, /\bMIT\b/)
    assert.doesNotMatch(html, /Cookie policy/)
  })

  test(`${name}: kit page frame`, () => {
    assert.match(html, /data-oriz-frame-grid/)
  })

  test(`${name}: no link to the retired support.oriz.in host`, () => {
    assert.doesNotMatch(html, /support\.oriz\.in/)
  })
}

test('home: current page marked and links use kit cards', () => {
  assert.match(pages.home, /aria-current="page"[^>]*>Causes home</)
  assert.match(pages.home, /rounded-xl border/)
})
