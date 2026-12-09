import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PostToc } from '@/components/PostToc'
import { PostDate, T } from '@/i18n/I18nProvider'
import { getPost, getPosts } from '@/lib/posts'
import { hasToc } from '@/lib/toc'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = getPost((await params).slug)
  return post ? { title: post.title, description: post.summary } : {}
}

export default async function BlogPost({ params }: { params: Promise<Params> }) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const toc = hasToc(post.headings)

  return (
    <main className="container-page pb-8 pt-12">
      <Link href="/blog/" className="text-sm text-slate-400 hover:text-slate-50">
        <T k="blog.back" />
      </Link>

      {/*
        Narrow screens: header, then the table of contents (sticky at the top), then the text.
        Wide screens (with a table of contents): the text on the left, the panel in a column on the right.
        Without a table of contents the post is a single centered column.
      */}
      <div
        className={
          toc
            ? 'mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-x-12'
            : 'mx-auto mt-8 max-w-3xl'
        }
      >
        <header>
          <h1 id="post-title" className="scroll-mt-24 text-3xl font-semibold leading-tight text-slate-50 sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            <PostDate date={post.date} />
            {post.author ? ` · ${post.author}` : ''}
          </p>
        </header>

        {toc && (
          // Narrow screens: this is the element that sticks (its parent is the whole post, so it has room).
          // Wide screens: it is the side column, and the panel inside it sticks instead.
          <div className="sticky top-3 z-10 mt-6 lg:static lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
            <PostToc title={post.title} headings={post.headings} />
          </div>
        )}

        <article className="prose-wx mt-10 lg:col-start-1 lg:row-start-2" dangerouslySetInnerHTML={{ __html: post.html }} />
      </div>
    </main>
  )
}
