import type { Category, ToolMeta } from './registry'

/** A ready, B local but limited, C needs a server or third party, D not practical locally. */
export type Grade = 'A' | 'B' | 'C' | 'D'

export type Audit = { grade: Grade; enabled: boolean; note: string }

/** Core job sends the user's input to a server or a third-party API. */
export const SERVER_SLUGS = new Set(['currency-converter', 'dns-lookup'])

/** Present in the engine, but the licence is not cleared for this product yet. */
const LICENSE_HOLD = new Set(['background-remover'])

/** Local conversion exists, but it does not match a desktop Office or print engine. */
const LOSSY = new Set([
  'pdf-to-word', 'word-to-pdf', 'pdf-to-ppt', 'pdf-to-excel', 'excel-to-pdf', 'powerpoint-to-pdf',
])

const FFMPEG: ReadonlySet<Category> = new Set(['audio', 'video'])

export function auditOf(tool: Pick<ToolMeta, 'slug' | 'category'>): Audit {
  if (SERVER_SLUGS.has(tool.slug)) {
    return { grade: 'C', enabled: false, note: 'This tool needs a third-party network service, so it is turned off. Files are never sent to a conversion server.' }
  }
  if (LICENSE_HOLD.has(tool.slug)) {
    return { grade: 'B', enabled: false, note: 'Turned off until the AGPL-3.0 background-removal package is accepted. See LICENSES.md.' }
  }
  if (LOSSY.has(tool.slug)) {
    return { grade: 'B', enabled: true, note: 'This runs on your device. Layout and styling can differ from Word, Excel, or PowerPoint.' }
  }
  if (tool.slug === 'html-to-pdf') {
    return { grade: 'A', enabled: true, note: 'Paste HTML or drop an .html file. Fetching a web address is turned off.' }
  }
  if (FFMPEG.has(tool.category)) {
    return { grade: 'A', enabled: true, note: 'Audio and video use FFmpeg in this tab. Large files can fail when the device runs out of memory. See THIRD_PARTY_NOTICES.md for the GPL core.' }
  }
  if (tool.category === 'ai') {
    return { grade: 'B', enabled: true, note: 'The model runs on this device. The first use downloads model weights. Your file is not uploaded.' }
  }
  if (tool.category === 'archive' && tool.slug !== 'archive-extractor' && /rar|7z/i.test(tool.slug)) {
    return { grade: 'B', enabled: true, note: 'Some archive formats depend on a WebAssembly unpacker and may not open every file.' }
  }
  return { grade: 'A', enabled: true, note: 'Processed in this browser. How large a file can be depends on this device, not on an account limit.' }
}

export function withAudit<T extends ToolMeta>(tools: T[]): T[] {
  return tools.map((tool) => {
    const audit = auditOf(tool)
    return { ...tool, grade: audit.grade, enabled: audit.enabled, auditNote: audit.note }
  })
}
