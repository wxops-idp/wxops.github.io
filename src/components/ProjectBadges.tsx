import type { ProjectMeta } from '@/lib/projects'

// Live status from GitHub, drawn by shields.io and loaded by the visitor's
// browser, so a new release shows up without rebuilding the site. Everything is
// derived from the project's `repo:`, following the layout W'xOps projects share:
// ci.yaml and e2e.yaml workflows, and a coverage file on the project's docs site.
function badge(repo: string, kind: ProjectMeta['badges'][number]) {
  const [owner, name] = new URL(repo).pathname.replace(/^\/+|\/+$|\.git$/g, '').split('/')
  const base = repo.replace(/\/+$|\.git$/g, '')
  const shields = 'https://img.shields.io'

  if (kind === 'release') {
    return {
      label: 'Latest release',
      image: `${shields}/github/v/release/${owner}/${name}?sort=semver`,
      href: `${base}/releases/latest`,
    }
  }
  if (kind === 'coverage') {
    const file = `https://${owner}.github.io/${name}/badges/coverage.json`
    return {
      label: 'Test coverage',
      image: `${shields}/endpoint?url=${encodeURIComponent(file)}`,
      href: `${base}/actions/workflows/ci.yaml`,
    }
  }
  const label = kind === 'ci' ? 'CI' : 'E2E'
  return {
    label: `${label} status`,
    image: `${shields}/github/actions/workflow/status/${owner}/${name}/${kind}.yaml?branch=main&label=${label}`,
    href: `${base}/actions/workflows/${kind}.yaml`,
  }
}

export function ProjectBadges({ project, className = '' }: { project: ProjectMeta; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {project.badges.map((kind) => {
        const { label, image, href } = badge(project.repo, kind)
        return (
          <li key={kind} className="h-5">
            <a href={href} target="_blank" rel="noopener noreferrer">
              {/* A plain img: the picture comes from another site and changes over time. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={label} height={20} className="h-5 w-auto" loading="lazy" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
