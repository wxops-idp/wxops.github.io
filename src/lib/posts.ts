import fs from 'node:fs'
import path from 'node:path'
import { readMarkdown, renderMarkdown, requireKeys } from '@/lib/markdown'
import type { Heading } from '@/lib/toc'

// Blog posts are plain markdown files in /content/blog:
//
//   ---
//   title: A title
//   date: 2026-12-09
//   summary: One sentence for the list page.
//   author: Optional
//   ---
//   The body, in markdown.
//
// The file name is the URL: content/blog/hello.md -> /blog/hello/

const dir = path.join(process.cwd(), 'content', 'blog')

export type PostMeta = {
  slug: string
  title: string
  date: string
  summary: string
  author?: string
}

export type Post = PostMeta & { html: string; headings: Heading[] }

function parse(file: string): { meta: PostMeta; body: string } {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = readMarkdown(path.join(dir, file))
  requireKeys(`content/blog/${file}`, data, ['title', 'date', 'summary'])
  // gray-matter turns a bare YAML date into a Date; keep it as YYYY-MM-DD.
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date)
  return {
    meta: {
      slug,
      title: String(data.title),
      date,
      summary: String(data.summary),
      author: data.author ? String(data.author) : undefined,
    },
    body,
  }
}

export function getPosts(): PostMeta[] {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => parse(f).meta)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPost(slug: string): Post | undefined {
  const file = `${slug}.md`
  if (!fs.existsSync(path.join(dir, file))) return undefined
  const { meta, body } = parse(file)
  return { ...meta, ...renderMarkdown(body) }
}
