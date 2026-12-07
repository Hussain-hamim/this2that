// "Under the hood", tips and related tools, rendered under every tool from registry data (see tools/guides.ts).
import { Link } from 'react-router-dom'
import { Cpu, Lightbulb, Download, ShieldCheck, BookOpen, Workflow } from 'lucide-react'
import { CATEGORIES, type ToolMeta } from '@/tools/registry'
import type { ToolGuide as Guide } from '@/tools/guides'
import { slugify } from '@/lib/slug'
import { ToolCard } from './ToolCard'

export function ToolGuideSection({ tool, guide }: { tool: ToolMeta; guide: Guide }) {
  const cat = CATEGORIES.find((c) => c.id === tool.category)!
  return (
    <div className="mt-16 space-y-12">
      <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
        <section className="rounded-xl border border-border bg-surface p-6 sm:p-7">
          <div>
            <div className="text-accent text-xs font-bold uppercase tracking-widest">Under the hood</div>
            <h2 className="mt-1.5 flex items-center gap-2 font-display text-2xl font-semibold"><Cpu className="size-5 text-accent" /> How {tool.name} works</h2>
            <p className="mt-3 leading-relaxed text-muted">{guide.how}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {guide.engines.map((e) => (
                <span key={e.name} title={e.what} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-2 px-2.5 py-1 text-xs"><span className="size-1.5 rounded-full bg-accent" />{e.name}</span>
              ))}
            </div>
            {(guide.inputs?.length || guide.outputs?.length) ? (
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
                {guide.inputs?.length ? <span><span className="font-semibold text-fg">Input:</span> {guide.inputs.join(' · ')}</span> : null}
                {guide.outputs?.length ? <span><span className="font-semibold text-fg">Output:</span> {guide.outputs.join(' · ')}</span> : null}
              </div>
            ) : null}
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <div className="flex items-start gap-2 rounded-lg border border-border bg-surface-2 p-3 text-xs"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" /><span><span className="font-semibold">Zero uploads.</span> Your files are processed in this tab and never sent to a server.</span></div>
              {guide.firstUse
                ? <div className="flex items-start gap-2 rounded-lg border border-border bg-surface-2 p-3 text-xs"><Download className="mt-0.5 size-4 shrink-0 text-accent" /><span><span className="font-semibold">First use downloads an engine:</span> {guide.firstUse}. It is cached afterwards.</span></div>
                : <div className="flex items-start gap-2 rounded-lg border border-border bg-surface-2 p-3 text-xs"><Download className="mt-0.5 size-4 shrink-0 text-accent" /><span><span className="font-semibold">Instant start.</span> No engine download needed, and it works offline once loaded.</span></div>}
            </div>
            {tool.pipeline && <Link to="/workspace" className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"><Workflow className="size-4" /> Also available as a Workspace step for batch {tool.pipeline === 'image' ? 'images' : 'PDFs'}</Link>}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-surface p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-semibold"><Lightbulb className="size-5 text-accent" /> Tips</h2>
          <ul className="mt-4 space-y-3">
            {guide.tips.map((t, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" /><span className="text-muted">{t}</span></li>
            ))}
          </ul>
          <Link to={`/docs/tools/${tool.category}#${slugify(tool.name)}`} className="mt-6 inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted transition hover:border-accent hover:text-fg"><BookOpen className="size-4" /> Read the full guide</Link>
        </section>
      </div>

      {guide.related.length > 0 && (
        <section>
          <div className="mb-4 flex items-end justify-between gap-4">
            <h2 className="font-display text-xl font-semibold">Related tools</h2>
            <Link to={`/category/${cat.id}`} className="text-sm text-accent hover:underline">All {cat.name.toLowerCase()} →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{guide.related.map((t) => <ToolCard key={t.slug} tool={t} />)}</div>
        </section>
      )}
    </div>
  )
}
