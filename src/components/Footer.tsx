import { VietnamFlag } from '@/components/VietnamFlag'
import { site } from '@/data/site'
import { T } from '@/i18n/I18nProvider'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page flex flex-col gap-3 py-8 text-sm text-slate-400 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl space-y-2">
          <p>
            © {new Date().getFullYear()} W&apos;xOps IDP. <T k="footer.license" /> {site.license}.
          </p>
          <p className="flex items-center gap-2">
            <VietnamFlag className="h-3.5 w-[21px]" />
            <T k="footer.vietnam" />
          </p>
          <p className="text-xs leading-5">
            <T k="footer.disclaimer" />
          </p>
        </div>
        {/* Padded so each link is easy to tap; the negative margin keeps the text aligned. */}
        <p className="-mx-2 flex flex-wrap sm:mx-0">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="px-2 py-2.5 hover:text-slate-200">
            GitHub
          </a>
          <a
            href={site.discussions}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-2.5 hover:text-slate-200"
          >
            <T k="footer.discussions" />
          </a>
          <a href={site.issues} target="_blank" rel="noopener noreferrer" className="px-2 py-2.5 hover:text-slate-200">
            <T k="footer.issues" />
          </a>
        </p>
      </div>
    </footer>
  )
}
