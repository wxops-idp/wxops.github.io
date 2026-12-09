import fs from 'node:fs'
import matter from 'gray-matter'
import { Marked, type Tokens } from 'marked'
import type { Heading } from '@/lib/toc'

// Shared by the blog (content/blog) and the projects (content/projects):
// a markdown file with YAML front matter.

export type MarkdownFile = {
  data: Record<string, unknown>
  body: string
}

export function readMarkdown(filePath: string): MarkdownFile {
  const { data, content } = matter(fs.readFileSync(filePath, 'utf8'))
  return { data, body: content }
}

// Plain text of a heading: "The `x` **idea**" -> "The x idea".
function plainText(tokens: Tokens.Generic[] | undefined): string {
  return (tokens ?? [])
    .map((t) => (t.tokens ? plainText(t.tokens) : String(t.text ?? t.raw ?? '')))
    .join('')
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section'
  )
}

// GitHub-style callouts. In a post, write:
//
//   > [!NOTE]
//   > Something the reader should notice.
//
// The five kinds are NOTE, TIP, IMPORTANT, WARNING and CAUTION. A plain `>` quote is unchanged.
const callouts = {
  note: {
    title: 'Note',
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  },
  tip: {
    title: 'Tip',
    icon: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
  },
  important: {
    title: 'Important',
    icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v2M12 13h.01"/>',
  },
  warning: {
    title: 'Warning',
    icon: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  },
  caution: {
    title: 'Caution',
    icon: '<path d="M12 16h.01M12 8v4M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/>',
  },
} as const

type CalloutKind = keyof typeof callouts

const calloutMarker = /^<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:<br\s*\/?>|\n)?/i

/** Render markdown to HTML. Every heading gets an id, and the headings are returned for a table of contents. */
export function renderMarkdown(body: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = []
  const used = new Map<string, number>()

  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const text = plainText(tokens as Tokens.Generic[])
        const base = slugify(text)
        const n = used.get(base) ?? 0
        used.set(base, n + 1)
        const id = n === 0 ? base : `${base}-${n}`
        headings.push({ id, text, depth })
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`
      },
      blockquote({ tokens }) {
        const body = this.parser.parse(tokens)
        const marker = calloutMarker.exec(body)
        if (!marker) return `<blockquote>\n${body}</blockquote>\n`

        const kind = marker[1].toLowerCase() as CalloutKind
        const { title, icon } = callouts[kind]
        // What is left of the first paragraph after the marker; drop it if the marker stood alone.
        const content = `<p>${body.slice(marker[0].length)}`.replace(/^<p>\s*<\/p>\s*/, '')
        return (
          `<div class="callout callout-${kind}" role="note">` +
          `<p class="callout-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ` +
          `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>${title}</p>\n` +
          `${content}</div>\n`
        )
      },
    },
  })

  // Tables get their own horizontal scroll so a wide one never pushes the page sideways on a phone.
  const html = (marked.parse(body, { async: false }) as string)
    .replace(/<table>/g, '<div class="overflow-x-auto"><table>')
    .replace(/<\/table>/g, '</table></div>')
  return { html, headings }
}

/** Fail the build with a clear message when a required front matter key is missing. */
export function requireKeys(label: string, data: Record<string, unknown>, keys: string[]): void {
  for (const key of keys) {
    if (!data[key]) throw new Error(`${label}: missing "${key}" in the front matter`)
  }
}
