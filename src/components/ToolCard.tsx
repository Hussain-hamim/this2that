import { Link } from 'react-router-dom'
import { Star, ArrowUpRight } from 'lucide-react'
import { CATEGORIES, type ToolMeta } from '@/tools/registry'
import { useFavorites } from '@/lib/store'
import { Badge, cn } from './ui'
import { ToolMascot } from './ToolMascot'

export const BADGE_COLORS: Record<string, string> = { AI: '#0EA5E9', HOT: '#F97316', NEW: '#10B981', PRO: '#2563EB' }
/** AI badges are hidden in browse UI; keep HOT / NEW / PRO only. */
export function visibleBadge(badge?: string) {
  return badge && badge !== 'AI' ? badge : null
}

export function ToolCard({ tool, compact, view = 'grid' }: { tool: ToolMeta; compact?: boolean; view?: 'grid' | 'list' }) {
  const cat = CATEGORIES.find((c) => c.id === tool.category) ?? CATEGORIES[0]
  const { isFav, toggle } = useFavorites()
  const fav = isFav(tool.slug)
  const star = (
    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(tool.slug) }} className={cn('relative z-10 -m-1.5 grid size-9 place-items-center rounded-lg transition-colors cursor-pointer', fav ? 'text-warn' : 'text-muted opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-warn [@media(hover:none)]:opacity-100')} aria-label={fav ? `Remove ${tool.name} from favorites` : `Add ${tool.name} to favorites`} aria-pressed={fav}><Star className={cn('size-4', fav && 'fill-current')} /></button>
  )
  if (view === 'list') {
    return (
      <Link to={`/${tool.slug}`} className="tool-tile group min-h-0 py-3">
        <span className="tool-tile-tip" role="tooltip">{tool.desc}</span>
        <span className="tool-tile-icon"><ToolMascot tool={tool} size={40} /></span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 font-medium">{tool.name}{visibleBadge(tool.badge) && <Badge color={BADGE_COLORS[tool.badge!]}>{tool.badge}</Badge>}</div>
          <p className="truncate text-sm text-muted">{tool.desc}</p>
        </div>
        <span className="hidden shrink-0 text-xs text-muted sm:inline">{cat.name}</span>
        {star}
        <ArrowUpRight className="size-4 shrink-0 text-muted" />
      </Link>
    )
  }
  return (
    <Link to={`/${tool.slug}`} className="tool-tile group h-full min-h-[4.75rem]">
      <span className="tool-tile-tip" role="tooltip">{tool.desc}</span>
      <span className="tool-tile-icon"><ToolMascot tool={tool} size={44} /></span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-2">
          <span className="font-medium leading-snug [overflow-wrap:anywhere]">{tool.name}</span>
          <span className="flex shrink-0 items-center gap-1">
            {visibleBadge(tool.badge) && <Badge color={BADGE_COLORS[tool.badge!]}>{tool.badge}</Badge>}
            {star}
          </span>
        </span>
        {!compact && <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted">{tool.desc}</span>}
        <span className="mt-2 block font-mono text-[11px] text-muted">/{tool.slug}</span>
      </span>
    </Link>
  )
}
