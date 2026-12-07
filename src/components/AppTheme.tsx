import { useSyncExternalStore, type ReactNode } from 'react'
import { Theme } from '@radix-ui/themes'
import { getPrefs, subscribePrefs, resolvedTheme, type AccentPref } from '@/lib/prefs'

/** Map This2That accent prefs onto Radix Themes accent scales. Brand hex still comes from prefs. */
const ACCENT: Record<AccentPref, 'blue' | 'sky' | 'teal' | 'cyan' | 'green' | 'gray' | 'orange' | 'red' | 'amber'> = {
  blue: 'blue',
  sky: 'sky',
  teal: 'teal',
  cyan: 'cyan',
  emerald: 'green',
  slate: 'gray',
  orange: 'orange',
  red: 'red',
  gold: 'amber',
}

/** Radix Theme provider: shadows, radii, spacing scale, and alpha colors follow Settings. */
export function AppTheme({ children }: { children: ReactNode }) {
  const prefs = useSyncExternalStore(subscribePrefs, getPrefs, getPrefs)
  return (
    <Theme
      accentColor={ACCENT[prefs.accent]}
      grayColor="slate"
      appearance={resolvedTheme(prefs)}
      radius={prefs.radius === 'sharp' ? 'none' : 'large'}
      scaling={prefs.density === 'compact' ? '90%' : '100%'}
      panelBackground="translucent"
      hasBackground={false}
    >
      {children}
    </Theme>
  )
}
