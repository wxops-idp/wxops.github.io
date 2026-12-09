'use client'

import { VietnamFlag } from '@/components/VietnamFlag'
import { useI18n } from '@/i18n/I18nProvider'

// One button that offers the other language: "VI" while the site is in English, "EN" while in Vietnamese.
// Its label is written in the language it switches to, so people can find it either way.
export function LanguageToggle() {
  const { lang, setLang } = useI18n()
  const next = lang === 'en' ? 'vi' : 'en'
  const label = next === 'vi' ? 'Tiếng Việt' : 'English'

  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={label}
      title={label}
      lang={next}
      className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-hover hover:text-slate-50"
    >
      {next === 'vi' && <VietnamFlag className="h-3 w-[18px]" />}
      {next.toUpperCase()}
    </button>
  )
}
