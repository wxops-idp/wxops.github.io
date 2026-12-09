// One place for the links the whole site shares.
export const site = {
  name: "W'xOps IDP",
  tagline: 'Open-source building blocks for Internal Developer Platforms',
  description:
    'An independent community building open-source control planes for agentic, networking and security in Kubernetes, with Crossplane and the cloud native ecosystem. Small projects that work on their own and fit together.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  github: 'https://github.com/wxops-idp',
  discussions: 'https://github.com/orgs/wxops-idp/discussions',
  // Each project is a markdown file here: adding a project is a pull request.
  projectsDir: 'https://github.com/wxops-idp/wxops.github.io/tree/main/content/projects',
  // The community-wide guide in this repository (each project may also have its own).
  contributing: 'https://github.com/wxops-idp/wxops.github.io/blob/main/CONTRIBUTING.md',
  // Questions and feedback go through issues, not email.
  issues: 'https://github.com/wxops-idp/wxops.github.io/issues',
  license: 'Apache-2.0',
}

// localStorage key for the chosen theme ("light" | "dark"); unset follows the OS.
export const THEME_KEY = 'wxops-theme'

// localStorage key for the chosen language ("en" | "vi").
export const LANG_KEY = 'wxops-lang'

// Prefix for files served from /public (needed when deployed under a sub-path).
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
}
