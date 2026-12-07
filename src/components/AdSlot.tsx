/** Reserved ad space. Never receives files or conversion results. */
export function AdSlot({ placement }: { placement: 'home' | 'category' | 'tool' }) {
  return (
    <aside className="mx-auto my-8 max-w-3xl px-4" data-ad-slot={placement} aria-label="Advertisement">
      <div className="flex min-h-20 items-center justify-center rounded-xl border border-dashed border-border text-xs text-muted">
        Ad
      </div>
    </aside>
  )
}
