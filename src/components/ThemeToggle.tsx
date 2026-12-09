'use client'

import { Moon, Sun } from 'lucide-react'
import { THEME_KEY } from '@/data/site'
import { useI18n } from '@/i18n/I18nProvider'

// Both icons are rendered and CSS shows the right one (see globals.css), so the
// server HTML never disagrees with the theme the inline script in layout.tsx
// has already applied.
export function ThemeToggle() {
  const { t } = useI18n()

  function toggle() {
    const root = document.documentElement
    const next = root.dataset.theme === 'light' ? 'dark' : 'light'
    root.dataset.theme = next
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t('theme.toggle')}
      title={t('theme.toggle')}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-hover hover:text-slate-50"
    >
      <Sun className="icon-sun h-4 w-4" aria-hidden="true" />
      <Moon className="icon-moon h-4 w-4" aria-hidden="true" />
    </button>
  )
}
