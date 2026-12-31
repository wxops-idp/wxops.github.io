import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { asset } from '@/data/site'
import { ProjectBadges } from '@/components/ProjectBadges'
import { T } from '@/i18n/I18nProvider'
import { getProject, getProjects } from '@/lib/projects'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return getProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const project = getProject((await params).slug)
  return project ? { title: project.name, description: project.tagline } : {}
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  return (
    <main className="container-page pb-8 pt-10">
      <Link href="/#projects" className="text-sm text-slate-400 hover:text-slate-50">
        <T k="project.back" />
      </Link>

      {/* Title */}
      <header className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
        <Image src={project.icon} alt="" width={96} height={96} className="h-24 w-24 shrink-0" priority />
        <div>
          <h1 className="text-3xl font-semibold text-slate-50 sm:text-4xl">{project.name}</h1>
          <p className="mt-1 text-sm text-slate-400">
            {project.status}
          </p>
          <p className="mt-3 max-w-2xl text-lg text-slate-300">{project.tagline}</p>
          <ProjectBadges project={project} className="mt-4" />
        </div>
      </header>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={project.docs} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          <T k="project.readDocs" />
        </a>
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn">
          <T k="project.viewGithub" />
        </a>
      </div>

      {/* Description: the markdown body of content/projects/<slug>.md */}
      <div className="prose-wx mt-10 max-w-3xl" dangerouslySetInnerHTML={{ __html: project.html }} />

      {/* Core features */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold text-slate-50">
          <T k="project.features" />
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {project.features.map((f) => (
            <div key={f.title} className="card p-5">
              <h3 className="font-medium text-slate-50">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Diagram */}
      {project.diagram && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-slate-50">
            <T k="project.how" />
          </h2>
          {/*
            Drawings usually have a light background, so they sit on a light frame. They are wide, so on a phone
            the picture keeps a readable size and pans sideways instead of shrinking until the labels vanish.
          */}
          <div className="mt-5 overflow-x-auto rounded-xl bg-[#f8f8f2] p-3 sm:p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(project.diagram.image)}
              alt={project.diagram.alt}
              className="h-auto w-[44rem] max-w-none md:w-full"
              loading="lazy"
            />
          </div>
          {project.diagram.caption && <p className="mt-3 text-sm text-slate-400">{project.diagram.caption}</p>}
          <p className="mt-2 text-sm text-slate-400">
            <span className="md:hidden">
              <T k="project.swipe" />{' '}
            </span>
            <a href={asset(project.diagram.image)} target="_blank" rel="noopener noreferrer" className="link">
              <T k="project.fullSize" />
            </a>
          </p>
        </section>
      )}

      {/* Demo */}
      {project.demo && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-slate-50">
            <T k="project.demo" />
          </h2>
          {project.demo.kind === 'gif' ? (
            // A gif is already a picture that loops, so it needs no player.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset(project.demo.src)}
              alt={`${project.name} demo`}
              className="mt-5 h-auto w-full rounded-xl border border-line"
              loading="lazy"
            />
          ) : (
            <video
              className="mt-5 w-full rounded-xl border border-line"
              controls
              muted
              playsInline
              preload="none"
              poster={project.demo.poster ? asset(project.demo.poster) : undefined}
            >
              <source src={asset(project.demo.src)} type={project.demo.mime} />
            </video>
          )}
          {project.demo.caption && <p className="mt-3 text-sm text-slate-400">{project.demo.caption}</p>}
        </section>
      )}

    </main>
  )
}
