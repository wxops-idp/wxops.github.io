import Image from 'next/image'
import Link from 'next/link'
import { Landscape } from '@/components/Landscape'
import { layers } from '@/data/layers'
import { asset, site } from '@/data/site'
import { PostDate, T } from '@/i18n/I18nProvider'
import type { MessageKey } from '@/i18n/messages'
import { getPosts } from '@/lib/posts'
import { getProjects } from '@/lib/projects'

const ideas: { title: MessageKey; text: MessageKey }[] = [
  { title: 'idea.api.title', text: 'idea.api.text' },
  { title: 'idea.small.title', text: 'idea.small.text' },
  { title: 'idea.eco.title', text: 'idea.eco.text' },
]

export default function Home() {
  const posts = getPosts().slice(0, 2)

  return (
    <main>
      {/* Hero */}
      <div className="bg-gradient-to-b from-accent/10 via-accent/[0.04] to-transparent">
        <section className="container-page grid items-center gap-10 pb-14 pt-16 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12">
          <div>
            <p className="eyebrow">
              <T k="hero.eyebrow" />
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl lg:text-[2.75rem] [html[lang=vi]_&]:leading-snug">
              <T k="hero.title" />
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              <T k="hero.intro1" />{' '}
              <a href="https://www.crossplane.io" target="_blank" rel="noopener noreferrer" className="link">
                Crossplane
              </a>{' '}
              <T k="hero.intro2" />{' '}
              <a href="https://landscape.cncf.io" target="_blank" rel="noopener noreferrer" className="link">
                CNCF landscape
              </a>{' '}
              <T k="hero.intro3" />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#projects" className="btn btn-primary">
                <T k="hero.explore" />
              </Link>
              <a href={site.discussions} target="_blank" rel="noopener noreferrer" className="btn">
                <T k="hero.join" />
              </a>
            </div>
          </div>

          <Image
            src={asset('/thumbnail.png')}
            alt="W'xOps IDP: Operation IDP, Internal Developer Platform, open source"
            width={1200}
            height={630}
            priority
            className="w-full rounded-2xl border border-line shadow-lg shadow-accent/10"
          />
        </section>
      </div>

      {/* The idea */}
      <section className="container-page pb-4">
        <div className="grid gap-8 border-y border-line py-10 sm:grid-cols-3">
          {ideas.map((idea) => (
            <div key={idea.title}>
              <h2 className="font-medium text-slate-50">
                <T k={idea.title} />
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                <T k={idea.text} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Landscape */}
      <section id="projects" className="container-page scroll-mt-8 py-14">
        <h2 className="text-2xl font-semibold text-slate-50">
          <T k="landscape.title" />
        </h2>
        <p className="mt-2 max-w-2xl text-slate-400">
          <T k="landscape.intro" />
        </p>
        <div className="mt-8">
          <Landscape layers={layers} projects={getProjects()} projectsDir={site.projectsDir} />
        </div>
      </section>

      {/* Blog */}
      {posts.length > 0 && (
        <section className="container-page py-12">
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold text-slate-50">
              <T k="blog.fromBlog" />
            </h2>
            <Link href="/blog/" className="link text-sm">
              <T k="blog.all" />
            </Link>
          </div>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}/`} className="block py-5 hover:bg-hover">
                  <p className="text-xs text-slate-400">
                    <PostDate date={post.date} />
                  </p>
                  <p className="mt-1 font-medium text-slate-50">{post.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{post.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Get involved */}
      <section className="container-page py-12">
        <h2 className="text-2xl font-semibold text-slate-50">
          <T k="involved.title" />
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div className="card p-5">
            <h3 className="font-medium text-slate-50">
              <T k="involved.use.title" />
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              <T k="involved.use.text" />
            </p>
          </div>
          <div className="card p-5">
            <h3 className="font-medium text-slate-50">
              <T k="involved.contribute.title" />
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              <T k="involved.contribute.text" />{' '}
              <a href={site.contributing} target="_blank" rel="noopener noreferrer" className="link">
                <T k="involved.contribute.link" />
              </a>
              .
            </p>
          </div>
          <div className="card p-5">
            <h3 className="font-medium text-slate-50">
              <T k="involved.hello.title" />
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              <T k="involved.hello.text" />{' '}
              <a href={site.discussions} target="_blank" rel="noopener noreferrer" className="link">
                <T k="involved.hello.link" />
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
