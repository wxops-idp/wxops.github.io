import fs from 'node:fs'
import path from 'node:path'
import { layers } from '@/data/layers'
import { readMarkdown, renderMarkdown, requireKeys } from '@/lib/markdown'

// Each project is one markdown file in /content/projects:
//
//   ---
//   name: PerAuth
//   layer: security            # agentic | networking | security (see src/data/layers.ts)
//   status: Alpha              # Alpha | Beta | Stable
//   badges: [release, ci]      # optional; default: release, ci, e2e, coverage ([] for none)
//   tagline: One sentence shown on the card and in the popup.
//   docs: https://example.com/docs
//   repo: https://github.com/org/repo
//   features:                  # the core features: three or four
//     - title: Authentication
//       text: One sentence.
//   demoCaption: Optional caption under the demo.
//   diagramCaption: Optional caption under the diagram.
//   ---
//   The description, in markdown. This is the text on the project page.
//
// The file name is the URL: content/projects/perauth.md -> /projects/perauth/
//
// Pictures and the demo are found by name in public/projects/<slug>/ — nothing
// to configure:
//   icon.png (required) · demo.mp4 or demo.gif (optional) · diagram.png (optional)
// (.svg, .webp and .jpg also work for the icon and diagram. A demo.mp4 can have a
// demo-poster.png, shown before it plays. If several demos exist, mp4 wins over
// webm, and webm over gif, because they are much smaller.)

const contentDir = path.join(process.cwd(), 'content', 'projects')
const publicDir = path.join(process.cwd(), 'public', 'projects')

const statuses = ['Alpha', 'Beta', 'Stable'] as const
const badgeKinds = ['release', 'ci', 'e2e', 'coverage'] as const

export type ProjectMeta = {
  slug: string
  name: string
  layer: string
  status: (typeof statuses)[number]
  badges: (typeof badgeKinds)[number][]
  tagline: string
  icon: string
  features: { title: string; text: string }[]
  docs: string
  repo: string
  // mp4 and webm play as a video; a gif is shown as a picture.
  demo?: { src: string; kind: 'video' | 'gif'; mime?: string; poster?: string; caption?: string }
  diagram?: { image: string; alt: string; caption?: string }
}

export type Project = ProjectMeta & { html: string }

const imageExts = ['png', 'svg', 'webp', 'jpg']

// In order of preference.
const demoTypes = [
  { ext: 'mp4', kind: 'video', mime: 'video/mp4' },
  { ext: 'webm', kind: 'video', mime: 'video/webm' },
  { ext: 'gif', kind: 'gif' },
] as const

/** The URL of public/projects/<slug>/<base>.<ext>, if such a file exists. */
function findAsset(slug: string, base: string, exts: string[]): string | undefined {
  const ext = exts.find((e) => fs.existsSync(path.join(publicDir, slug, `${base}.${e}`)))
  return ext ? `/projects/${slug}/${base}.${ext}` : undefined
}

function parse(file: string): { meta: ProjectMeta; body: string } {
  const slug = file.replace(/\.md$/, '')
  const label = `content/projects/${file}`
  const { data, body } = readMarkdown(path.join(contentDir, file))

  requireKeys(label, data, ['name', 'layer', 'status', 'tagline', 'docs', 'repo', 'features'])

  if (!layers.some((l) => l.id === data.layer)) {
    throw new Error(`${label}: unknown layer "${data.layer}" (use one of: ${layers.map((l) => l.id).join(', ')})`)
  }
  if (!statuses.includes(data.status as (typeof statuses)[number])) {
    throw new Error(`${label}: status must be one of ${statuses.join(', ')}`)
  }
  if (!Array.isArray(data.features) || data.features.some((f) => !f?.title || !f?.text)) {
    throw new Error(`${label}: "features" must be a list of { title, text }`)
  }

  const badges = data.badges ?? [...badgeKinds]
  if (!Array.isArray(badges) || badges.some((b) => !badgeKinds.includes(b))) {
    throw new Error(`${label}: "badges" must be a list of ${badgeKinds.join(', ')}`)
  }

  const icon = findAsset(slug, 'icon', imageExts)
  if (!icon) throw new Error(`${label}: add an icon at public/projects/${slug}/icon.png`)

  const demoType = demoTypes.find((t) => findAsset(slug, 'demo', [t.ext]))
  const demoSrc = demoType && findAsset(slug, 'demo', [demoType.ext])
  const image = findAsset(slug, 'diagram', imageExts)
  const name = String(data.name)

  return {
    meta: {
      slug,
      name,
      layer: String(data.layer),
      status: data.status as ProjectMeta['status'],
      badges,
      tagline: String(data.tagline),
      icon,
      features: data.features.map((f: { title: unknown; text: unknown }) => ({
        title: String(f.title),
        text: String(f.text),
      })),
      docs: String(data.docs),
      repo: String(data.repo),
      demo: demoType && demoSrc
        ? {
            src: demoSrc,
            kind: demoType.kind,
            mime: 'mime' in demoType ? demoType.mime : undefined,
            poster: demoType.kind === 'video' ? findAsset(slug, 'demo-poster', imageExts) : undefined,
            caption: data.demoCaption ? String(data.demoCaption) : undefined,
          }
        : undefined,
      diagram: image
        ? {
            image,
            alt: data.diagramAlt ? String(data.diagramAlt) : `${name} architecture diagram`,
            caption: data.diagramCaption ? String(data.diagramCaption) : undefined,
          }
        : undefined,
    },
    body,
  }
}

export function getProjects(): ProjectMeta[] {
  if (!fs.existsSync(contentDir)) return []
  return fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => parse(f).meta)
    .sort((a, b) => a.name.localeCompare(b.name))
}

export function getProject(slug: string): Project | undefined {
  const file = `${slug}.md`
  if (!fs.existsSync(path.join(contentDir, file))) return undefined
  const { meta, body } = parse(file)
  return { ...meta, html: renderMarkdown(body).html }
}
