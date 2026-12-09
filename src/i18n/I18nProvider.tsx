'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LANG_KEY } from '@/data/site'
import { messages, type Lang, type MessageKey } from '@/i18n/messages'

type I18n = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: MessageKey) => string
}

const I18nContext = createContext<I18n>({
  lang: 'en',
  setLang: () => {},
  t: (key) => messages.en[key],
})

// The site is a static export, so the HTML is always built in English. A visitor who
// picked Vietnamese is switched over right after the page loads (the choice is kept
// in localStorage); everyone else sees English from the first paint.
export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    try {
      if (localStorage.getItem(LANG_KEY) === 'vi') setLangState('vi')
    } catch {
      // Storage can be blocked; the site stays in English.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(LANG_KEY, next)
    } catch {
      // The language still changes for this visit.
    }
  }, [])

  const value = useMemo<I18n>(() => ({ lang, setLang, t: (key) => messages[lang][key] }), [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

/** The current language, a way to change it, and the translate function. */
export function useI18n(): I18n {
  return useContext(I18nContext)
}

/** A translated string, for server components that cannot call the hook: <T k="nav.blog" />. */
export function T({ k }: { k: MessageKey }) {
  return <>{useI18n().t(k)}</>
}

/** A date in the reader's language. Takes "YYYY-MM-DD". */
export function PostDate({ date }: { date: string }) {
  const { lang } = useI18n()
  return (
    <>
      {new Date(`${date}T00:00:00Z`).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
      })}
    </>
  )
}
