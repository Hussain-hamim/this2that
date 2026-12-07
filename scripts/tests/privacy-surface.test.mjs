import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => readFileSync(join(root, p), 'utf8')

test('remote page fetch is refused', () => {
  const src = read('api/fetch-page.ts')
  assert.match(src, /410/)
  assert.doesNotMatch(src, /await fetch\(/)
})

test('link preview fetch is refused', () => {
  const src = read('api/meta.ts')
  assert.match(src, /410/)
  assert.doesNotMatch(src, /await fetch\(/)
})

test('HTML to PDF does not call the page API', () => {
  const src = read('src/tools/convert/html-to-pdf.tsx')
  assert.doesNotMatch(src, /api\/fetch-page/)
  assert.doesNotMatch(src, /fetch\(`/)
})

test('workspace URL import does not download files', () => {
  const src = read('src/pages/workspace/inputs.ts')
  const fn = src.slice(src.indexOf('export async function fromUrl'))
  assert.match(fn, /turned off/)
  assert.doesNotMatch(fn.slice(0, fn.indexOf('export async function fromSamples')), /await fetch\(/)
})

test('server-backed tools are removed from the enabled catalog', () => {
  const registry = read('src/tools/registry.ts')
  assert.match(registry, /filter\(\(tool\) => tool\.enabled !== false\)/)
  const audit = read('src/tools/audit.ts')
  assert.match(audit, /currency-converter/)
  assert.match(audit, /dns-lookup/)
  assert.match(audit, /background-remover/)
  assert.match(audit, /grade: 'C'/)
})

test('ad slot is not wired to file data', () => {
  const src = read('src/components/AdSlot.tsx')
  assert.match(src, /Advertisement/)
  assert.doesNotMatch(src, /File|Blob|FormData|fetch\(/)
})

test('health check does not accept a body', () => {
  const src = read('api/health.ts')
  assert.match(src, /This2That/)
  assert.doesNotMatch(src, /req\.body|file/)
})
