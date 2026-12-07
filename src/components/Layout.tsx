import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { Search, Menu, X, ChevronDown, Settings as SettingsIcon, History as HistoryIcon } from 'lucide-react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { ThemeSwitcher } from './ThemeSwitcher'
import { Footer } from './Footer'
import { PageTransition } from './motion'
import { Logo } from './Logo'
import { CommandPalette } from './CommandPalette'
import { Toaster } from './toast'
import { GlobalDrop } from './DropFlow'
import { ShortcutsOverlay, OnboardingTour, OfflineIndicator, InstallPrompt, useGlobalShortcuts } from './Overlays'
import { useReducedMotion } from '@/lib/store'
import { cn } from './ui'
import { bootDone } from '@/lib/boot'
import { ErrorBoundary } from './ErrorBoundary'
import { UpdateBar } from './app/AppStatus'
import { startFrameWatchdog, startOffscreenMotion } from '@/lib/offscreenMotion'

export const REPO_URL = ''

// Scroll position per history entry, so Back and Forward return to where the reader was (a blog search result list,
// a long category page) instead of the top. New navigations still start at the top.
const scrollByKey = new Map<string, number>()
const SCROLL_KEY = 'of:scroll'
function savedScroll(key: string): number | undefined {
  if (scrollByKey.has(key)) return scrollByKey.get(key)
  try { const v = JSON.parse(sessionStorage.getItem(SCROLL_KEY) || '{}')[key]; return typeof v === 'number' ? v : undefined } catch { return undefined }
}
function persistScroll() {
  try { sessionStorage.setItem(SCROLL_KEY, JSON.stringify(Object.fromEntries([...scrollByKey].slice(-50)))) } catch { /* storage may be blocked */ }
}

export function Layout() {
  const reduce = useReducedMotion()
  const [palette, setPalette] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const openPalette = useCallback(() => setPalette(true), [])
  const { help, setHelp } = useGlobalShortcuts(openPalette)
  const loc = useLocation()
  const navType = useNavigationType()
  const keyRef = useRef(loc.key)
  useLayoutEffect(() => { keyRef.current = loc.key }, [loc.key])
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    let t = 0
    const save = () => { scrollByKey.set(keyRef.current, Math.round(window.scrollY)); clearTimeout(t); t = window.setTimeout(persistScroll, 250) }
    window.addEventListener('scroll', save, { passive: true })
    window.addEventListener('pagehide', persistScroll)
    return () => { window.removeEventListener('scroll', save); window.removeEventListener('pagehide', persistScroll); clearTimeout(t) }
  }, [])
  useEffect(() => {
    setMobile(false)
    const y = navType === 'POP' ? savedScroll(loc.key) : undefined
    if (y == null) { if (!loc.hash) window.scrollTo({ top: 0 }); return }
    // The page may still be loading (lazy route, list animating in), so keep trying until it is tall enough, for up to 2 s.
    // Any wheel, touch or key from the reader stops it.
    let raf = 0, stop = false
    const end = Date.now() + 2000
    const cancel = () => { stop = true }
    const tryScroll = () => {
      if (stop) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      window.scrollTo({ top: Math.min(y, Math.max(0, max)) })
      if (max < y && Date.now() < end) raf = requestAnimationFrame(tryScroll)
    }
    tryScroll()
    const opts = { passive: true, once: true } as const
    window.addEventListener('wheel', cancel, opts); window.addEventListener('touchstart', cancel, opts); window.addEventListener('keydown', cancel, opts)
    return () => { stop = true; cancelAnimationFrame(raf); window.removeEventListener('wheel', cancel); window.removeEventListener('touchstart', cancel); window.removeEventListener('keydown', cancel) }
  }, [loc.pathname]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const a = startOffscreenMotion(), b = startFrameWatchdog(); return () => { a(); b() } }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p) } }
    const s = () => setScrolled(window.scrollY > 8)
    window.addEventListener('keydown', k); window.addEventListener('scroll', s)
    return () => { window.removeEventListener('keydown', k); window.removeEventListener('scroll', s) }
  }, [])

  return (
    <MotionConfig reducedMotion={reduce ? 'always' : 'never'}>
    <div className="flex min-h-screen flex-col">
      <header className={cn('sticky top-0 z-50 border-b transition-colors duration-200', scrolled ? 'border-border bg-[var(--color-panel-translucent)] shadow-2 backdrop-blur-md' : 'border-transparent bg-[var(--color-panel-translucent)]')}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent">Skip to content</a>
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6 md:gap-2 lg:gap-4">
          <Link to="/" className="flex items-center gap-2 font-display text-base font-semibold tracking-tight text-accent">
            <Logo size={28} /> This2That
          </Link>
          <nav aria-label="Main" className="ml-2 hidden items-center gap-1 text-sm md:flex">
            <NavDrop label="Convert" items={[['/image-converter', 'Image'], ['/video-converter', 'Video'], ['/audio-converter', 'Audio'], ['/pdf-to-word', 'PDF to Word'], ['/category/convert', 'All converters']]} />
            <NavDrop label="Compress" items={[['/compress-pdf', 'PDF'], ['/image-compressor', 'Image'], ['/video-compressor', 'Video']]} />
            <NavDrop label="Tools" items={[['/tools', 'All tools'], ['/merge-pdf', 'Merge PDF'], ['/split-pdf', 'Split PDF'], ['/category/pdf', 'PDF tools']]} />
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button data-tour="search" onClick={() => setPalette(true)} aria-label="Search" className="hidden h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-border bg-surface px-3 text-sm text-muted transition-colors hover:border-accent/40 hover:text-fg sm:flex cursor-pointer">
              <Search className="size-4 text-accent" /><span className="md:sr-only xl:not-sr-only">Search tools</span> <kbd className="ml-2 rounded border border-border px-1.5 font-mono text-[10px] md:hidden xl:inline">Ctrl K</kbd>
            </button>
            <button onClick={() => setPalette(true)} className="grid size-11 place-items-center rounded-xl text-muted hover:bg-surface-2 sm:hidden" aria-label="Search"><Search className="size-4" /></button>
            <Link to="/history" className="hidden size-9 place-items-center rounded-xl text-muted hover:bg-surface-2 hover:text-fg md:grid" aria-label="History" title="History"><HistoryIcon className="size-4" /></Link>
            <Link to="/settings" className="hidden size-9 place-items-center rounded-xl text-muted hover:bg-surface-2 hover:text-fg md:grid" aria-label="Settings" title="Settings"><SettingsIcon className="size-4" /></Link>
            <span data-tour="theme" className="inline-flex rounded-xl"><ThemeSwitcher /></span>
            <button onClick={() => setMobile(!mobile)} className="grid size-11 place-items-center rounded-xl text-muted hover:bg-surface-2 md:hidden" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="mobile-menu">{mobile ? <X className="size-5" /> : <Menu className="size-5" />}</button>
          </div>
        </div>
        {mobile && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-surface px-4 py-3 md:hidden">
            <div className="grid grid-cols-2 gap-1">{[['/image-converter', 'Convert'], ['/compress-pdf', 'Compress'], ['/tools', 'All tools'], ['/about', 'About'], ['/privacy', 'Privacy'], ['/settings', 'Settings']].map(([to, l]) => <Link key={to} to={to} className="flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-surface-2">{l}</Link>)}</div>
          </motion.div>
        )}
      </header>
      <main id="main" tabIndex={-1} className="flex-1 outline-none"><AnimatePresence mode="wait" initial={false}><PageTransition key={loc.pathname} k={loc.pathname}><ErrorBoundary title="This page could not load." onError={bootDone}><Suspense fallback={<RouteSkeleton />}><Outlet /><BootDone /></Suspense></ErrorBoundary></PageTransition></AnimatePresence></main>
      <Footer />
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
      <ShortcutsOverlay open={help} onClose={() => setHelp(false)} />
      <GlobalDrop />
      <OnboardingTour />
      <OfflineIndicator />
      <InstallPrompt />
      <UpdateBar />
      <Toaster />
    </div>
    </MotionConfig>
  )
}

/** Commits only once the route's lazy chunk has resolved (it sits inside the Suspense boundary), then ends the boot splash. */
function NavDrop({ label, items }: { label: string; items: [string, string][] }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false) }}>
      <button type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((v) => !v)} className="flex items-center gap-1 rounded-lg px-3 py-2 text-muted hover:text-fg cursor-pointer">
        {label} <ChevronDown className={cn('size-3.5 transition', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 min-w-44 pt-1">
          <div className="rounded-xl border border-border bg-surface py-1 shadow-4">
            {items.map(([to, name]) => <Link key={to} to={to} className="block px-3 py-2 text-sm text-muted hover:bg-surface-2 hover:text-fg">{name}</Link>)}
          </div>
        </div>
      )}
    </div>
  )
}

function BootDone() {
  useEffect(() => { bootDone() }, [])
  return null
}

function RouteSkeleton() {
  return (
    <div className="of-delay mx-auto max-w-7xl px-4 pt-12 sm:px-6" role="status" aria-busy="true" aria-label="Loading">
      <div className="skeleton h-10 w-64" /><div className="skeleton mt-3 h-4 w-96 max-w-full" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton h-40 rounded-2xl" />)}</div>
    </div>
  )
}
