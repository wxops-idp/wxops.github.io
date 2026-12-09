'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useI18n } from '@/i18n/I18nProvider'
import { tocEntries, type Heading } from '@/lib/toc'

type Props = {
  /** The post title, shown as the first entry (it links to the top of the post). */
  title: string
  headings: Heading[]
}

const STORAGE_KEY = 'wxops-toc'
const TITLE_ID = 'post-title'
// A heading counts as "current" once it has scrolled past this many pixels from the top.
const OFFSET = 120

// "On this page": follows you while you read.
//  - Wide screens: a side panel that stays in view. It is open by default and
//    remembers if you close it.
//  - Narrow screens: a bar that sticks to the top, showing the current section;
//    it opens a dropdown, which closes when you pick an entry.
// The highlighted entry follows your scroll position, and a thin line shows how
// far through the post you are.
export function PostToc({ title, headings }: Props) {
  const { t } = useI18n()
  const entries = [{ id: TITLE_ID, text: title, depth: 1 }, ...tocEntries(headings)]

  // null = no choice yet: open on wide screens, closed on narrow ones (see listClass).
  const [pref, setPref] = useState<'open' | 'closed' | null>(null)
  const [wide, setWide] = useState(false)
  const [active, setActive] = useState(TITLE_ID)
  const [progress, setProgress] = useState(0)
  const boxRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const expanded = pref ? pref === 'open' : wide

  // Track the viewport width, and restore a saved choice (wide screens only).
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    setWide(mq.matches)
    if (mq.matches) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved === 'open' || saved === 'closed') setPref(saved)
      } catch {
        // Storage can be blocked; the default is fine.
      }
    }
    const onChange = (e: MediaQueryListEvent) => setWide(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Follow the reader: the current section and the reading progress.
  useEffect(() => {
    const els = entries.map((e) => document.getElementById(e.id)).filter((el): el is HTMLElement => !!el)

    // The work per scroll event is a handful of position reads, so no throttling is needed.
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      let current = els[0]?.id ?? TITLE_ID
      for (const el of els) {
        if (el.getBoundingClientRect().top <= OFFSET) current = el.id
        else break
      }
      if (atBottom && els.length) current = els[els.length - 1].id
      setActive(current)

      const max = document.documentElement.scrollHeight - window.innerHeight
      // Rounded to 1% so React skips renders that would not change anything.
      setProgress(max > 0 ? Math.round(Math.min(1, Math.max(0, window.scrollY / max)) * 100) / 100 : 0)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
    // entries is derived from props that never change for a page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keep the current entry visible inside a long list.
  useEffect(() => {
    const list = listRef.current
    const item = list?.querySelector<HTMLElement>(`[data-toc-id="${active}"]`)
    if (!list || !item || !expanded) return
    const top = item.offsetTop
    if (top < list.scrollTop + 8 || top > list.scrollTop + list.clientHeight - 48) {
      list.scrollTop = Math.max(0, top - 48)
    }
  }, [active, expanded])

  // Narrow screens: a click outside, or Esc, closes the dropdown.
  useEffect(() => {
    if (wide || !expanded) return
    const onPointerDown = (e: PointerEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setPref('closed')
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPref('closed')
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [wide, expanded])

  function toggle() {
    const next = expanded ? 'closed' : 'open'
    setPref(next)
    if (wide) {
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Not saving is fine.
      }
    }
  }

  // Before the first interaction CSS decides: open on wide screens, closed on narrow ones.
  const listClass = pref === 'open' ? 'block' : pref === 'closed' ? 'hidden' : 'hidden lg:block'
  const activeText = entries.find((e) => e.id === active)?.text

  return (
    // Narrow screens: the page wraps this in a sticky bar. Wide screens: this fills the whole side column
    // (lg:h-full) so the inner box has room to stick while you scroll past the article.
    <nav aria-label={t('toc.title')} className="lg:h-full">
      <div ref={boxRef} className="relative rounded-xl border border-line bg-raised lg:sticky lg:top-8">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={expanded}
          aria-controls="toc-list"
          className="relative flex w-full items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left text-sm hover:bg-hover"
        >
          <span className="min-w-0 truncate">
            <span className="font-medium text-slate-50">{t('toc.title')}</span>
            {!expanded && activeText && <span className="text-slate-400"> · {activeText}</span>}
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
          {/* Reading progress */}
          <span
            aria-hidden="true"
            className="absolute inset-x-4 bottom-0 h-0.5 overflow-hidden rounded-full bg-line"
          >
            <span className="block h-full origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
          </span>
        </button>

        <div
          id="toc-list"
          ref={listRef}
          // Narrow screens: a floating dropdown. Wide screens: part of the panel.
          className={`${listClass} absolute inset-x-0 top-full mt-2 max-h-[60vh] overflow-y-auto rounded-xl border border-line bg-raised p-2 shadow-lg lg:static lg:mt-0 lg:max-h-[calc(100vh-10rem)] lg:rounded-none lg:border-0 lg:border-t lg:bg-transparent lg:p-3 lg:shadow-none`}
        >
          <ol className="ml-1 border-l border-line text-sm">
            {entries.map((e) => {
              const current = e.id === active
              return (
                <li key={e.id}>
                  <a
                    href={`#${e.id}`}
                    data-toc-id={e.id}
                    aria-current={current ? 'location' : undefined}
                    onClick={() => {
                      setActive(e.id)
                      if (!wide) setPref('closed')
                    }}
                    className={`-ml-px block border-l-2 py-2.5 pr-2 leading-5 transition-colors lg:py-1.5 ${
                      e.depth === 3 ? 'pl-6' : 'pl-3'
                    } ${
                      current
                        ? 'border-accent font-medium text-slate-50'
                        : 'border-transparent text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {e.text}
                  </a>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </nav>
  )
}
