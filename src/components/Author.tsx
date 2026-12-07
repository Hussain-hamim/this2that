import { cn } from './ui'

/** No-op stubs. Author branding was removed from This2That. */
export function SocialIcon({ className }: { id?: string; className?: string }) {
  return <span className={cn('inline-block size-4', className)} aria-hidden="true" />
}

export function AuthorAvatar({ size = 40, className }: { size?: number; className?: string }) {
  return <span className={cn('inline-block rounded-full bg-surface-2', className)} style={{ width: size, height: size }} aria-hidden="true" />
}

export function AuthorLinks({ className }: { className?: string }) {
  return <div className={className} />
}

export function MadeByCard({ className }: { className?: string }) {
  return <div className={className} />
}
