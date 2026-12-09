import { Github } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { LanguageToggle } from '@/components/LanguageToggle'
import { ThemeToggle } from '@/components/ThemeToggle'
import { site } from '@/data/site'
import { T } from '@/i18n/I18nProvider'

// Every item is 40px tall so it is easy to tap.
const itemClass =
  'inline-flex h-10 items-center rounded-lg px-3 text-sm text-slate-300 transition-colors hover:bg-hover hover:text-slate-50'

// Phones: row 1 is the brand with GitHub, language and theme; row 2 is the links.
// From 640px up everything sits on a single row.
export function Header() {
  return (
    <header className="border-b border-line">
      <div className="container-page flex flex-wrap items-center gap-x-2 py-2 sm:h-16 sm:flex-nowrap sm:py-0">
        <Link href="/" className="order-1 flex items-center gap-3 font-semibold text-slate-50">
          <Image src="/logo.png" alt="" width={480} height={286} className="h-9 w-auto" priority />
          <span>W&apos;xOps IDP</span>
        </Link>

        <div className="order-2 ml-auto flex items-center sm:order-3 sm:ml-2 sm:gap-1">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={itemClass}>
            <Github className="h-5 w-5 sm:hidden" aria-hidden="true" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <nav aria-label="Main" className="order-3 -ml-3 flex w-full items-center sm:order-2 sm:ml-auto sm:w-auto">
          <Link href="/#projects" className={itemClass}>
            <T k="nav.projects" />
          </Link>
          <Link href="/blog/" className={itemClass}>
            <T k="nav.blog" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
