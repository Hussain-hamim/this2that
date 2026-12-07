import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Star, Clock, ArrowRight, Upload } from 'lucide-react'
import { CATEGORIES, TOOLS, toolBySlug, type ToolMeta } from '@/tools/registry'
import { ToolMascot } from '@/components/ToolMascot'
import { searchTools } from '@/components/CommandPalette'
import { cn } from '@/components/ui'
import { setHandoff, suggestFor } from '@/lib/handoff'
import { useFavorites, useRecent } from '@/lib/store'
import { setJsonLd, setPageMeta } from '@/lib/seo'
import { detectFile, toolsForFormat } from '@/lib/detect'
import { AdSlot } from '@/components/AdSlot'

const base = import.meta.env.BASE_URL

const FEATURED = [
  'merge-pdf', 'split-pdf', 'compress-pdf', 'pdf-to-image', 'image-to-pdf', 'pdf-to-word', 'word-to-pdf',
  'image-converter', 'image-compressor', 'image-resizer', 'heic-converter',
  'video-converter', 'video-compressor', 'extract-audio', 'audio-converter',
  'qr-generator', 'json-formatter', 'sign-pdf',
]

const fadeUp = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } }

export default function Home() {
  const [q, setQ] = useState('')
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const nav = useNavigate()
  const results = useMemo(() => (q.trim() ? searchTools(q).slice(0, 12) : []), [q])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t && t.closest('input, textarea, select, [contenteditable="true"]')) return
      e.preventDefault()
      inputRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setPageMeta('This2That | Convert files in your browser', 'Free PDF, image, video and file tools in your browser. Nothing is uploaded.')
    const home = location.origin + base
    setJsonLd('home', {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', '@id': home + '#website', name: 'This2That', url: home, potentialAction: { '@type': 'SearchAction', target: `${home}tools?q={search_term_string}`, 'query-input': 'required name=search_term_string' } },
        { '@type': 'SoftwareApplication', name: 'This2That', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (web browser)', url: home, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
      ],
    })
    return () => setJsonLd('home', null)
  }, [])

  const featured = FEATURED.map(toolBySlug).filter(Boolean) as ToolMeta[]
  const mainCats = CATEGORIES.filter((c) => ['pdf', 'image', 'video', 'audio', 'convert'].includes(c.id))

  return (
    <div className="pb-10">
      <section className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 sm:pt-12">
        <motion.div {...fadeUp} transition={{ duration: 0.35 }} className="max-w-2xl">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">This2That</h1>
          <p className="mt-2 max-w-xl text-base text-muted sm:text-lg">Convert, compress and edit files here. Nothing is uploaded.</p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.35, delay: 0.06 }} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className={cn(
            'flex h-12 min-w-0 flex-1 items-center gap-2 rounded-xl border bg-surface px-4 transition-shadow',
            focused ? 'border-accent shadow-[0_0_0_3px_var(--accent-a5)]' : 'border-border shadow-1',
          )}>
            <Search className={cn('size-4 shrink-0 transition-colors', focused ? 'text-accent' : 'text-muted')} />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) nav('/' + results[0].slug) }}
              placeholder="Search tools — pdf, compress, convert…"
              aria-label="Search tools"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
            />
            {!q && <kbd className="hidden rounded border border-border px-1.5 font-mono text-[10px] text-muted sm:inline">/</kbd>}
          </label>
          <QuickDrop />
        </motion.div>

        {results.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 overflow-hidden rounded-xl border border-border bg-surface shadow-3"
          >
            {results.map((t) => (
              <li key={t.slug}>
                <Link to={'/' + t.slug} className="flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-surface-2">
                  <ToolMascot tool={t} size={32} />
                  <span className="font-medium">{t.name}</span>
                  <span className="truncate text-muted">{t.desc}</span>
                  <ArrowRight className="ml-auto size-3.5 shrink-0 text-muted" />
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </section>

      <Personal />

      <section className="mx-auto mt-8 max-w-5xl px-4 sm:px-6">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">Popular tools</h2>
          <Link to="/tools" className="inline-flex items-center gap-1 text-sm text-accent hover:underline">
            All {TOOLS.length} tools <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((t, i) => <ToolTile key={t.slug} tool={t} i={i} />)}
        </div>
      </section>

      {mainCats.map((c) => {
        const list = TOOLS.filter((t) => t.category === c.id).slice(0, 8)
        if (!list.length) return null
        return (
          <section key={c.id} className="mx-auto mt-8 max-w-5xl px-4 sm:px-6">
            <div className="mb-3 flex items-end justify-between gap-3">
              <h2 className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">{c.name}</h2>
              <Link to={`/category/${c.id}`} className="text-sm text-accent hover:underline">All {c.name}</Link>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {list.map((t, i) => <ToolTile key={t.slug} tool={t} i={i} />)}
            </div>
          </section>
        )
      })}

      <div className="mx-auto mt-8 max-w-5xl px-4 sm:px-6">
        <AdSlot placement="home" />
      </div>
    </div>
  )
}

function ToolTile({ tool, i = 0 }: { tool: ToolMeta; i?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.25, delay: Math.min(i, 8) * 0.03 }}>
      <Link to={'/' + tool.slug} className="tool-tile group">
        <span className="tool-tile-tip" role="tooltip">{tool.desc}</span>
        <span className="tool-tile-icon"><ToolMascot tool={tool} size={44} /></span>
        <span className="min-w-0 text-[13px] font-medium leading-snug text-fg">{tool.name}</span>
      </Link>
    </motion.div>
  )
}

function QuickDrop() {
  const [over, setOver] = useState(false)
  const nav = useNavigate()
  const pick = async (f: File) => {
    const tools = await detectFile(f).then((d) => toolsForFormat(d.format, f)).catch(() => suggestFor(f).map(toolBySlug).filter(Boolean) as ToolMeta[])
    const t = tools[0]
    if (!t) { nav('/tools'); return }
    setHandoff([f])
    nav('/' + t.slug)
  }
  return (
    <label
      onDragOver={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files[0]; if (f) void pick(f) }}
      className={cn(
        'inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all',
        over ? 'bg-accent brightness-95 text-on-accent scale-[1.02]' : 'bg-accent text-on-accent hover:brightness-95',
      )}
    >
      <input type="file" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void pick(f); e.target.value = '' }} />
      <Upload className="size-4" />
      Open file
    </label>
  )
}

function Personal() {
  const { fav } = useFavorites()
  const { recent } = useRecent()
  const f = fav.map(toolBySlug).filter(Boolean) as ToolMeta[]
  const r = recent.map(toolBySlug).filter(Boolean) as ToolMeta[]
  if (!f.length && !r.length) return null
  return (
    <section className="mx-auto mt-8 max-w-5xl px-4 sm:px-6">
      {f.length > 0 && (
        <div className="mb-5">
          <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold tracking-tight sm:text-2xl"><Star className="size-5 text-warn" /> Favorites</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
            {f.slice(0, 6).map((t, i) => <ToolTile key={t.slug} tool={t} i={i} />)}
          </div>
        </div>
      )}
      {r.length > 0 && (
        <div>
          <h2 className="mb-2.5 flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-muted"><Clock className="size-4" /> Recent</h2>
          <div className="flex flex-wrap gap-2">
            {r.slice(0, 8).map((t) => (
              <Link key={t.slug} to={'/' + t.slug} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent/40 hover:text-fg">
                <ToolMascot tool={t} size={22} />{t.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
