import { Link } from 'react-router-dom'
import { ShieldCheck, Keyboard, Download, ArrowUpRight, Rss } from 'lucide-react'
import { CATEGORIES, TOOLS, type ToolMeta } from '@/tools/registry'
import { cn } from '@/components/ui'
import { catGroups, colsClass, spanClass } from '@/lib/catgrid'
import { overlayBus, useInstall } from '@/lib/ux'
import { OnlineDot } from './Overlays'
import { Logo } from './Logo'
import { OfflineReadyBadge } from './app/AppStatus'

const BASE = import.meta.env.BASE_URL

type FLink = { to: string; label: string; external?: boolean }

function pick(cats: string[], n: number): FLink[] {
  return TOOLS.filter((t) => cats.includes(t.category))
    .map((t, i) => ({ t, i }))
    .sort((a, b) => Number(!!b.t.popular) - Number(!!a.t.popular) || a.i - b.i)
    .slice(0, n)
    .map(({ t }: { t: ToolMeta }) => ({ to: `/${t.slug}`, label: t.name }))
}

const count = (id: string) => TOOLS.filter((t) => t.category === id).length

function Column({ title, links, more }: { title: string; links: FLink[]; more?: FLink }) {
  if (!links.length) return null
  return (
    <div className="min-w-0">
      <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-fg">{title}</h2>
      <ul className="space-y-2 text-sm text-muted">
        {links.map((l) => (
          <li key={l.to + l.label} className="leading-snug">
            {l.external
              ? <a href={l.to} target={l.to.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="link-underline hover:text-fg">{l.label}</a>
              : <Link to={l.to} className="link-underline hover:text-fg">{l.label}</Link>}
          </li>
        ))}
        {more && <li><Link to={more.to} className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">{more.label}<ArrowUpRight className="size-3" /></Link></li>}
      </ul>
    </div>
  )
}

export function Footer() {
  const popular: FLink[] = TOOLS.filter((t) => t.popular).slice(0, 8).map((t) => ({ to: `/${t.slug}`, label: t.name }))
  const videoAudio = [...pick(['video'], 3), ...pick(['audio'], 3)]
  const resources: FLink[] = [
    { to: '/about', label: 'About' },
    { to: '/privacy', label: 'Privacy' },
    { to: '/contact', label: 'Contact' },
    { to: '/legal', label: 'Legal' },
    { to: '/settings', label: 'Settings' },
    { to: `${BASE}sitemap.xml`, label: 'Sitemap', external: true },
  ]
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-border bg-[var(--color-panel-translucent)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mb-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-6 text-sm">
          <span><strong className="font-display text-lg text-fg">{TOOLS.length}</strong> <span className="text-muted">tools</span></span>
          <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
          <span><strong className="font-display text-lg text-fg">{CATEGORIES.length}</strong> <span className="text-muted">categories</span></span>
          <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 text-success"><ShieldCheck className="size-4" /> Runs in your browser</span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[minmax(270px,1.2fr)_repeat(3,minmax(0,1fr))] xl:grid-cols-[290px_repeat(6,minmax(0,1fr))]">
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1 lg:row-span-2 xl:row-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 font-display text-lg font-bold"><Logo size={28} /> This2That</Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">Convert files in your browser. No uploads, no sign-up, no watermarks.</p>
          </div>
          <Column title="Popular tools" links={popular} more={{ to: '/tools', label: `All ${TOOLS.length} tools` }} />
          <Column title="PDF" links={pick(['pdf'], 7)} more={{ to: '/category/pdf', label: 'All PDF tools' }} />
          <Column title="Image" links={pick(['image'], 7)} more={{ to: '/category/image', label: 'All image tools' }} />
          <Column title="Video and Audio" links={videoAudio} more={{ to: '/category/video', label: 'All video tools' }} />
          <Column title="Convert" links={pick(['convert'], 7)} more={{ to: '/category/convert', label: 'All converters' }} />
          <Column title="Developer" links={pick(['dev'], 7)} more={{ to: '/category/dev', label: 'All developer tools' }} />
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 border-t border-border pt-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-fg">Categories</h2>
            <div className="space-y-2">{catGroups(CATEGORIES).map((group, gi) => {
              const lay = { base: 1, sm: 2, md: 4 }
              return group.length > 0 && (
                <ul key={gi} className={cn('grid gap-2', colsClass(lay))}>
                  {group.map((c, i) => (
                    <li key={c.id} className={cn('min-w-0', spanClass(i, group.length, lay))}>
                      <Link to={`/category/${c.id}`} className="group flex min-h-10 items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3 text-sm text-muted transition hover:border-accent/60 hover:text-fg">
                        <span className="flex min-w-0 items-center gap-2 py-1.5"><span className="size-2 shrink-0 rounded-full" style={{ background: c.color }} /><span className="leading-tight">{c.name}</span></span>
                        <span className="shrink-0 font-mono text-[11px] text-muted">{count(c.id)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )
            })}</div>
          </div>
          <div className="min-w-0">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-fg">Resources</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted">
              {resources.map((l) => (
                <li key={l.label} className="leading-snug">
                  {l.external
                    ? <a href={l.to} target={l.to.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="link-underline hover:text-fg">{l.label}</a>
                    : <Link to={l.to} className="link-underline hover:text-fg">{l.label}</Link>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-muted sm:px-6 md:flex-row md:items-center md:justify-between">
          <span>© {year} This2That</span>
          <FooterApp />
        </div>
      </div>
    </footer>
  )
}

function FooterApp() {
  const { canPrompt, installed, prompt } = useInstall()
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={() => overlayBus.emit('shortcuts')} className="flex min-h-9 items-center gap-1.5 rounded-lg border border-border px-2.5 hover:border-accent hover:text-fg cursor-pointer"><Keyboard className="size-3.5" /> Shortcuts <kbd className="rounded border border-border px-1 text-[10px]">?</kbd></button>
      {canPrompt && !installed && <button onClick={async () => { const r = await prompt(); if (r === 'unavailable') location.assign(`${BASE}install`) }} className="flex min-h-9 items-center gap-1.5 rounded-lg border border-border px-2.5 hover:border-accent hover:text-fg cursor-pointer"><Download className="size-3.5" /> Install app</button>}
      {!canPrompt && !installed && <Link to="/install" className="flex min-h-9 items-center gap-1.5 rounded-lg border border-border px-2.5 hover:border-accent hover:text-fg"><Download className="size-3.5" /> Get the app</Link>}
      <OfflineReadyBadge />
      <span className="flex min-h-9 items-center rounded-lg border border-border px-2.5"><OnlineDot /></span>
      <a href={`${BASE}blog/rss.xml`} className="flex min-h-9 items-center gap-1 px-1 hover:text-fg"><Rss className="size-3" /> RSS</a>
    </div>
  )
}
