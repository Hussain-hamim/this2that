// Thin Radix wrappers — keep Squoosh/PDF24 styling, get focus trap + a11y for free.
import * as Dialog from '@radix-ui/react-dialog'
import * as Popover from '@radix-ui/react-popover'
import { cn } from './ui'

export function AppDialog({
  open,
  onOpenChange,
  label,
  children,
  contentClassName,
  overlayClassName,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  label: string
  children: React.ReactNode
  contentClassName?: string
  overlayClassName?: string
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={cn('fixed inset-0 z-[100] bg-[var(--color-overlay)] backdrop-blur-sm', overlayClassName)} />
        <Dialog.Content
          aria-label={label}
          className={cn('fixed left-1/2 top-[12vh] z-[101] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-xl shadow-5 outline-none', contentClassName)}
          onOpenAutoFocus={(e) => {
            const el = (e.currentTarget as HTMLElement).querySelector<HTMLElement>('[data-autofocus]')
            if (el) { e.preventDefault(); el.focus() }
          }}
        >
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function AppPopover({
  open,
  onOpenChange,
  trigger,
  children,
  contentClassName,
  align = 'end',
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  trigger: React.ReactNode
  children: React.ReactNode
  contentClassName?: string
  align?: 'start' | 'center' | 'end'
}) {
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align={align}
          sideOffset={8}
          className={cn('z-50 rounded-xl shadow-5 outline-none', contentClassName)}
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

export { Dialog, Popover }
