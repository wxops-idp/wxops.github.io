import type { Metadata } from 'next'
import Link from 'next/link'
import { PostDate, T } from '@/i18n/I18nProvider'
import { getPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'News and notes from the W’xOps IDP community.',
}

export default function BlogIndex() {
  const posts = getPosts()

  return (
    <main className="container-page max-w-3xl pb-8 pt-16">
      <h1 className="text-3xl font-semibold text-slate-50">
        <T k="blog.title" />
      </h1>
      <p className="mt-3 text-slate-400">
        <T k="blog.intro" />
      </p>
      {/* Only shown in Vietnamese: the posts themselves are markdown files in English. */}
      <p className="mt-1 hidden text-sm text-slate-400 [html[lang=vi]_&]:block">
        <T k="blog.englishOnly" />
      </p>

      {posts.length === 0 ? (
        <p className="mt-10 text-slate-400">
          <T k="blog.empty" />
        </p>
      ) : (
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}/`} className="block py-6 hover:bg-hover">
                <p className="text-xs text-slate-400">
                  <PostDate date={post.date} />
                </p>
                <h2 className="mt-1 text-lg font-medium text-slate-50">{post.title}</h2>
                <p className="mt-1 text-slate-400">{post.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
