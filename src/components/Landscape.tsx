'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { LayoutGrid, LayoutList, X } from 'lucide-react'
import type { Layer } from '@/data/layers'
import type { ProjectMeta } from '@/lib/projects'
import { ProjectBadges } from '@/components/ProjectBadges'
import { ProjectCard } from '@/components/ProjectCard'
import { useI18n } from '@/i18n/I18nProvider'
import type { MessageKey } from '@/i18n/messages'

type View = 'icons' | 'cards'

type Props = {
  layers: Layer[]
  projects: ProjectMeta[]
  /** The folder of project files (adding a project is a pull request to it). */
  projectsDir: string
}

const views: { id: View; label: MessageKey; Icon: typeof LayoutGrid }[] = [
  { id: 'icons', label: 'landscape.icons', Icon: LayoutGrid },
  { id: 'cards', label: 'landscape.cards', Icon: LayoutList },
]

export function Landscape({ layers, projects, projectsDir }: Props) {
  const { lang, t } = useI18n()
  const [view, setView] = useState<View>('icons')
  const [selected, setSelected] = useState<ProjectMeta | null>(null)

  return (
    // One frame around the whole landscape; each layer is a row inside it.
    <div className="overflow-hidden rounded-2xl border border-line">
      {/* Frame header */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <p className="text-sm font-medium text-slate-100">{t('landscape.frame')}</p>
        <div role="group" aria-label={t('landscape.view')} className="inline-flex rounded-lg border border-line p-0.5">
          {views.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
                view === id ? 'bg-hover text-slate-50' : 'text-slate-400 hover:text-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {t(label)}
            </button>
          ))}
        </div>
      </div>

      {/* Layers */}
      <div className="divide-y divide-line">
        {layers.map((layer) => {
          const items = projects.filter((p) => p.layer === layer.id)
          const text = lang === 'vi' ? layer.vi : layer
          return (
            <section
              key={layer.id}
              aria-labelledby={`layer-${layer.id}`}
              className="grid gap-4 px-5 py-6 md:grid-cols-[13rem_1fr] md:gap-8"
            >
              <div>
                <h3 id={`layer-${layer.id}`} className="font-medium text-slate-50">
                  {text.name}
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">{text.description}</p>
              </div>

              {items.length === 0 ? (
                <p className="self-center text-sm text-slate-400">{t('landscape.empty')}</p>
              ) : view === 'icons' ? (
                // Compact tiles (about six to a row on a laptop) so a busy layer stays short.
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-3">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <button
                        type="button"
                        onClick={() => setSelected(p)}
                        aria-haspopup="dialog"
                        className="card flex h-full w-full flex-col items-center gap-2 p-3 text-center transition-colors hover:bg-hover"
                      >
                        <Image src={p.icon} alt="" width={64} height={64} className="h-12 w-12" />
                        <span className="break-words text-[13px] font-medium leading-tight text-slate-50">{p.name}</span>
                        <span className="-mt-1 text-xs text-slate-400">{p.status}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                // As many cards per row as fit: three on a laptop, two on a tablet, one on a phone.
                <div className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-3">
                  {items.map((p) => (
                    <ProjectCard key={p.slug} project={p} />
                  ))}
                </div>
              )}
            </section>
          )
        })}
      </div>

      {/* Frame footer: the landscape is code, so adding to it is a pull request. */}
      <p className="border-t border-line px-5 py-3 text-sm text-slate-400">
        {t('landscape.note1')}{' '}
        <a href={projectsDir} target="_blank" rel="noopener noreferrer" className="link font-mono text-[0.9em]">
          content/projects
        </a>{' '}
        {t('landscape.note2')}
      </p>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </div>
  )
}

// A native <dialog>: the browser handles the focus trap, Esc and the backdrop.
function ProjectDialog({ project, onClose }: { project: ProjectMeta | null; onClose: () => void }) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      // A click on the backdrop lands on the <dialog> itself, not on its content.
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-xl border border-line bg-raised p-0 text-slate-200 backdrop:bg-black/60"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image src={project.icon} alt="" width={64} height={64} className="h-16 w-16 shrink-0" />
              <div>
                <h2 id="project-dialog-title" className="text-xl font-semibold text-slate-50">
                  {project.name}
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  {project.status}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('project.close')}
              className="-mr-2 -mt-2 rounded-lg p-2 text-slate-400 hover:bg-hover hover:text-slate-50"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ProjectBadges project={project} className="mt-5" />

          <p className="mt-4 text-slate-100">{project.tagline}</p>

          <h3 className="mt-6 text-sm font-medium text-slate-100">{t('project.features')}</h3>
          <ul className="mt-3 space-y-3">
            {project.features.map((f) => (
              <li key={f.title} className="text-sm leading-6 text-slate-400">
                <span className="font-medium text-slate-100">{f.title}.</span> {f.text}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/projects/${project.slug}/`} className="btn btn-primary">
              {t('project.overviewFull')}
            </Link>
            <a href={project.docs} target="_blank" rel="noopener noreferrer" className="btn">
              {t('project.docs')}
            </a>
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn">
              GitHub
            </a>
          </div>
        </div>
      )}
    </dialog>
  )
}
