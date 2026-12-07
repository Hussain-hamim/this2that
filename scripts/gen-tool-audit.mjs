// Writes docs/TOOL_AUDIT.md from the tool catalog. Grades match src/tools/audit.ts.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const files = [
  join(root, 'src/tools/registry.ts'),
  ...readdirSync(join(root, 'src/tools/batches')).filter((f) => f.endsWith('.ts')).map((f) => join(root, 'src/tools/batches', f)),
]
const text = files.map((f) => readFileSync(f, 'utf8')).join('\n')
const tools = [...text.matchAll(/slug:\s*'([^']+)'[\s\S]{0,500}?category:\s*'(\w+)'/g)]
  .map((m) => ({ slug: m[1], name: m[1], category: m[2] }))
  .filter((t, i, a) => a.findIndex((x) => x.slug === t.slug) === i)

const SERVER = new Set(['currency-converter', 'dns-lookup'])
const HOLD = new Set(['background-remover'])
const LOSSY = new Set(['pdf-to-word', 'word-to-pdf', 'pdf-to-ppt', 'pdf-to-excel', 'excel-to-pdf', 'powerpoint-to-pdf'])
const FFMPEG = new Set(['audio', 'video'])

function grade(t) {
  if (SERVER.has(t.slug)) return ['C', 'disabled', 'Third-party network API']
  if (HOLD.has(t.slug)) return ['B', 'disabled', 'AGPL background removal not accepted yet']
  if (LOSSY.has(t.slug)) return ['B', 'enabled', 'Local, limited Office fidelity']
  if (t.slug === 'html-to-pdf') return ['A', 'enabled', 'Local HTML only; URL fetch removed']
  if (FFMPEG.has(t.category)) return ['A', 'enabled', 'ffmpeg.wasm in the tab; GPL core; memory bound']
  if (t.category === 'ai') return ['B', 'enabled', 'On-device model; weights download, file stays local']
  return ['A', 'enabled', 'Browser-local; size depends on device memory']
}

const rows = tools.map((t) => ({ ...t, g: grade(t) }))
const counts = { A: 0, B: 0, C: 0, D: 0 }
for (const r of rows) counts[r.g[0]]++
const byCat = {}
for (const r of rows) {
  byCat[r.category] ??= { A: 0, B: 0, C: 0, D: 0, off: 0 }
  byCat[r.category][r.g[0]]++
  if (r.g[1] === 'disabled') byCat[r.category].off++
}

const lines = [
  '# This2That tool audit',
  '',
  'Static review of the This2That catalog after the This2That privacy pass. A grade means the tool is offered and its implementation reads as browser-local. It is not a claim that every output was byte-compared in this pass.',
  '',
  'Grades:',
  '',
  '- A: browser-local and enabled',
  '- B: local, but limited fidelity, or held for a licence. Held tools are not offered.',
  '- C: needs a server or third party, disabled',
  '- D: not practical locally (none in this pass)',
  '',
  `Catalog entries: ${rows.length}. Enabled: ${rows.filter((r) => r.g[1] === 'enabled').length}. Disabled: ${rows.filter((r) => r.g[1] === 'disabled').length}.`,
  '',
  `| Grade | Count |`,
  `| --- | ---: |`,
  `| A | ${counts.A} |`,
  `| B | ${counts.B} |`,
  `| C | ${counts.C} |`,
  `| D | ${counts.D} |`,
  '',
  '## By category',
  '',
  '| Category | A | B | C | D | Disabled |',
  '| --- | ---: | ---: | ---: | ---: | ---: |',
  ...Object.keys(byCat).sort().map((id) => {
    const c = byCat[id]
    return `| ${id} | ${c.A} | ${c.B} | ${c.C} | ${c.D} | ${c.off} |`
  }),
  '',
  '## Disabled (C)',
  '',
  ...rows.filter((r) => r.g[0] === 'C').map((r) => `- \`${r.slug}\` (${r.category}): ${r.g[2]}`),
  '',
  '## Limited fidelity (B), still local',
  '',
  ...rows.filter((r) => r.g[0] === 'B').map((r) => `- \`${r.slug}\` (${r.category}): ${r.g[2]}`),
  '',
  '## Priority converters checked in source',
  '',
  'These pages exist and do not call `/api/fetch-page` or `/api/meta`:',
  '',
  '- Image: canvas and `@jsquash` tools under `src/tools/image`',
  '- PDF: pdf-lib and PDF.js tools under `src/tools/pdf`, plus `image-to-pdf` and `pdf-to-image`',
  '- Archives: JSZip, fflate, and zip.js under `src/tools/archive`',
  '- Utilities: word counter, JSON, Base64, hash, QR, and color tools under `src/tools/text`, `src/tools/dev`, and `src/tools/design`',
  '- Documents: local HTML/Markdown/CSV paths; Word and Excel conversions stay enabled with a layout caveat',
  '- Audio and video: `@ffmpeg/ffmpeg` via `src/lib/ffmpeg.ts`, gated by the GPL notice in `THIRD_PARTY_NOTICES.md`',
  '',
  '## Full list',
  '',
  '| Slug | Category | Grade | Offered | Note |',
  '| --- | --- | --- | --- | --- |',
  ...rows.sort((a, b) => a.category.localeCompare(b.category) || a.slug.localeCompare(b.slug)).map((r) => `| ${r.slug} | ${r.category} | ${r.g[0]} | ${r.g[1]} | ${r.g[2]} |`),
  '',
]
writeFileSync(join(root, 'docs/TOOL_AUDIT.md'), lines.join('\n'))
console.log(`wrote docs/TOOL_AUDIT.md (${rows.length} tools)`)
