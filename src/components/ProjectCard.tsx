'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ProjectBadges } from '@/components/ProjectBadges'
import { useI18n } from '@/i18n/I18nProvider'
import type { ProjectMeta } from '@/lib/projects'

// A compact card: the landscape fits three or more in a row on a laptop.
export function ProjectCard({ project }: { project: ProjectMeta }) {
  const { t } = useI18n()

  return (
    <article className="card flex h-full flex-col p-4">
      <div className="flex items-center gap-3">
        <Image src={project.icon} alt="" width={48} height={48} className="h-10 w-10 shrink-0" />
        <div className="min-w-0">
          <h3 className="break-words font-semibold leading-tight text-slate-50">
            <Link href={`/projects/${project.slug}/`} className="underline-offset-4 hover:underline">
              {project.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            {project.status}
          </p>
        </div>
      </div>

      <ProjectBadges project={project} className="mt-3" />

      <p className="mt-3 text-sm leading-5 text-slate-300">{project.tagline}</p>

      <ul className="mt-3 space-y-0.5 text-xs text-slate-400">
        {project.features.map((f) => (
          <li key={f.title}>{f.title}</li>
        ))}
      </ul>

      {/* The buttons sit at the bottom, so cards in the same row line up. */}
      <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
        <Link href={`/projects/${project.slug}/`} className="btn btn-primary col-span-2 justify-center !px-3 !py-1.5">
          {t('project.overview')}
        </Link>
        <a href={project.docs} target="_blank" rel="noopener noreferrer" className="btn justify-center !px-3 !py-1.5">
          {t('project.docs')}
        </a>
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn justify-center !px-3 !py-1.5">
          GitHub
        </a>
      </div>
    </article>
  )
}
