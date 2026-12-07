import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { ChevronRight, Star } from 'lucide-react'
import { CATEGORIES, loadTool, toolBySlug } from '@/tools/registry'
import { ToolMascot } from '@/components/ToolMascot'
import { ToolGuideSection } from '@/components/ToolGuide'
import { toolGuide } from '@/tools/guides'
import { setJsonLd, setPageMeta } from '@/lib/seo'
import { Badge, cn, Spinner } from '@/components/ui'
import { useFavorites, useRecent } from '@/lib/store'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { WatchPreview } from '@/components/ToolPreview'
import { BADGE_COLORS, visibleBadge } from '@/components/ToolCard'
import NotFound from './NotFound'
import { MobileActionBar, QuickBar, WhatNext } from '@/components/ToolExtras'
import { remountBus } from '@/lib/ux'
import { AdSlot } from '@/components/AdSlot'

// Short or older addresses people type or bookmark. Used only when no tool has that slug.
const SLUG_ALIASES: Record<string, string> = {
  sketch: 'sketch-board', whiteboard: 'sketch-board',
  'ppt-to-pdf': 'powerpoint-to-pdf', 'pptx-to-pdf': 'powerpoint-to-pdf',
  'jpg-to-pdf': 'image-to-pdf', 'png-to-pdf': 'image-to-pdf', 'pdf-to-jpg': 'pdf-to-image', 'pdf-to-png': 'pdf-to-image',
  'compress-image': 'image-compressor', 'resize-image': 'image-resizer',
}

export default function ToolPage() {
  const { slug = '' } = useParams()
  const loc = useLocation()
  const tool = toolBySlug(slug)
  const loader = loadTool(slug)
  const Comp = useMemo(() => (loader ? lazy(loader) : null), [slug])
  const { push } = useRecent()
  const { isFav, toggle } = useFavorites()
  const guide = useMemo(() => (tool ? toolGuide(tool) : null), [slug])
  const toolArea = useRef<HTMLDivElement>(null)
  const [mount, setMount] = useState(0)
  useEffect(() => remountBus.on(() => setMount((m) => m + 1)), [])
  useEffect(() => {
    const f = () => { if (tool) toggle(tool.slug) }
    window.addEventListener('of:toggle-fav', f); return () => window.removeEventListener('of:toggle-fav', f)
  }, [slug, toggle])
  useEffect(() => {
    if (!tool || !guide) return
    push(tool.slug)
    setPageMeta(`${tool.name} | This2That`, `${tool.desc} Free, no uploads, no sign-up. Runs in your browser. File size depends on this device.`)
    const url = location.origin + location.pathname
    setJsonLd('tool', {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'SoftwareApplication', name: tool.name, description: tool.desc, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (web browser)', url, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
        { '@type': 'HowTo', name: `How to use ${tool.name}`, step: guide.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })) },
        { '@type': 'FAQPage', mainEntity: guide.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: location.origin + import.meta.env.BASE_URL },
          { '@type': 'ListItem', position: 2, name: CATEGORIES.find((c) => c.id === tool.category)?.name ?? tool.category, item: `${location.origin}${import.meta.env.BASE_URL}category/${tool.category}` },
          { '@type': 'ListItem', position: 3, name: tool.name, item: url },
        ] },
      ],
    })
    return () => setJsonLd('tool', null)
  }, [slug])
  if (!tool && SLUG_ALIASES[slug] && toolBySlug(SLUG_ALIASES[slug])) return <Navigate to={`/${SLUG_ALIASES[slug]}${loc.search}${loc.hash}`} replace />
  if (!tool || !guide) return <NotFound />
  const cat = CATEGORIES.find((c) => c.id === tool.category)!
  return (
    <div className="pb-safe-bar relative">
      <div className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <QuickBar current={tool.slug} className="mb-4" />
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
          <Link to="/" className="hover:text-fg">Home</Link><ChevronRight className="size-3" />
          <Link to={`/category/${cat.id}`} className="hover:text-fg">{cat.name}</Link><ChevronRight className="size-3" />
          <span className="text-fg" aria-current="page">{tool.name}</span>
        </nav>
        <div className="mt-5 flex flex-wrap items-start gap-4">
          <div className="grid size-14 place-items-center rounded-xl bg-surface-2"><ToolMascot tool={tool} size={48} /></div>
          <div className="min-w-0 flex-1">
            <h1 className="flex flex-wrap items-center gap-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">{tool.name}{visibleBadge(tool.badge) && <Badge color={BADGE_COLORS[tool.badge!]}>{tool.badge}</Badge>}</h1>
            <p className="mt-1.5 max-w-2xl text-muted">{tool.desc}</p>
            {tool.grade === 'B' && tool.auditNote && <p className="mt-2 max-w-2xl text-sm text-muted">{tool.auditNote}</p>}
          </div>
          <button onClick={() => toggle(tool.slug)} title="Save (F)" aria-pressed={isFav(tool.slug)} className={cn('flex min-h-11 items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm cursor-pointer', isFav(tool.slug) ? 'text-warn' : 'text-muted hover:text-fg')}>
            <Star className={cn('size-4', isFav(tool.slug) && 'fill-current')} /> {isFav(tool.slug) ? 'Saved' : 'Save'}
          </button>
        </div>
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface shadow-sm" ref={toolArea}>
          <div className="checker min-h-[12rem] p-5 sm:p-6">
            <ErrorBoundary key={slug + ':' + mount}>
              <Suspense fallback={<ToolSkeleton />}>
                {Comp ? <Comp /> : <div className="p-10 text-center text-muted">This tool is coming soon.</div>}
              </Suspense>
            </ErrorBoundary>
          </div>
        </div>
        <WatchPreview slug={tool.slug} name={tool.name} className="mx-auto mt-10 max-w-3xl" />
        <ToolGuideSection tool={tool} guide={guide} />
        <AdSlot placement="tool" />
        <WhatNext slug={tool.slug} />
        <MobileActionBar container={toolArea} slug={tool.slug + ':' + mount} />
      </div>
    </div>
  )
}

function ToolSkeleton() {
  return (
    <Spinner size="lg" label="Loading tool…" className="of-delay min-h-[16rem] flex-col justify-center" />
  )
}
