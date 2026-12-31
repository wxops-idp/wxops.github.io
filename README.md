# W'xOps IDP — website

The website of **W'xOps IDP**, a community and organization shipping open-source projects for Internal Developer Platforms. It shows the landscape of projects — each with a short description, a demo, its core features and a link to its documentation — and a small blog.

Next.js (static export) + Tailwind CSS. No client-side framework code, no database.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Add a project to the landscape

A project is one markdown file, like a blog post. The landscape card, the popup and the `/projects/<slug>/` page are all generated from it. No code to change.

1. Add `content/projects/<slug>.md` (copy [`perauth.md`](content/projects/perauth.md)): the front matter holds the short facts, the body is the description.
2. Put the pictures in `public/projects/<slug>/`, named by convention and found automatically: `icon.png` (required), `demo.mp4` **or** `demo.gif` (optional), `diagram.png` (optional). A `demo.mp4` can also have a `demo-poster.png`, shown before it plays.

```markdown
---
name: MyProject
layer: security        # agentic | networking | security
status: Alpha          # Alpha | Beta | Stable
tagline: One sentence for the card and the popup.
docs: https://example.com/docs
repo: https://github.com/org/repo
features:              # the core features: three or four
  - title: Something
    text: One sentence.
demoCaption: Optional.
diagramCaption: Optional.
---

The description, in markdown. This is the text on the project page.
```

A typo in the front matter (unknown layer, missing field, missing icon) fails the build with a message saying what to fix. The three layers themselves are in [`src/data/layers.ts`](src/data/layers.ts).

Both formats work. A `.gif` is the easiest to make (any screen recorder) and shows as a looping picture. An `.mp4` has a play button and sound controls, and is much smaller: a 70-second GIF is several megabytes, the same video is well under one. Convert a gif with `ffmpeg -i demo.gif -movflags faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" demo.mp4`. If both files exist, the `.mp4` is used. `.webm` works too.

## Project badges

**By default, every project shows all four badges: `[release, ci, e2e, coverage]`.** You do not need to add anything to the markdown for this.

Add `badges:` to a project's front matter only to show fewer. The list replaces the default, it does not add to it:

| In the front matter | What shows |
|---|---|
| no `badges:` line | all four |
| `badges: [release, ci]` | release and CI only |
| `badges: []` | none |

The badges are built from the `repo:` line, loaded from shields.io by the visitor's browser, and need no rebuild. They expect `ci.yaml` and `e2e.yaml` workflows on `main`, and `badges/coverage.json` on the project's GitHub Pages site.

## Write a blog post

Add a markdown file to [`content/blog/`](content/blog/). The file name is the URL. Use `##` and `###` headings: a post with two or more gets an "On this page" panel automatically. It follows the reader (current section, reading progress) and can be closed and reopened.

```markdown
---
title: A title
date: 2026-12-09
summary: One sentence, shown on the list pages.
author: Optional
---

The body, in markdown.
```

To highlight something, use a callout, the same syntax as on GitHub. Start a quote with the kind in brackets:

```markdown
> [!NOTE]
> Something the reader should notice.

> [!TIP]
> A shortcut or a good habit.

> [!IMPORTANT]
> The one thing not to miss.

> [!WARNING]
> Something that can go wrong.

> [!CAUTION]
> Something that can do real harm.
```

Each kind has its own colour and icon, in light and dark. A callout can hold several paragraphs, lists and links; keep every line starting with `>`. A plain `>` quote, without the bracket line, stays an ordinary quote.

## Languages

The interface comes in English and Vietnamese. The header button (`VI` / `EN`) switches it, and the choice is remembered in the browser.

- The words of the interface are in [`src/i18n/messages.ts`](src/i18n/messages.ts): one list per language. The Vietnamese list must have every key the English one has, or the build fails. Use `<T k="some.key" />` in a page (or `useI18n()` in a client component) to show one.
- The layer names are written in both languages in [`src/data/layers.ts`](src/data/layers.ts).
- Blog posts and project pages are markdown and stay in English.
- To add a language, add a list in `messages.ts` and register it in `messages`, `languages` and the `Lang` type, then give `LanguageToggle` a way to pick it.

## Configuration

The org links (GitHub, Discussions, contributing guide, projects folder) live in [`src/data/site.ts`](src/data/site.ts). Copy `.env.example` to `.env.local` to set the site URL.

## Contributing

Bug, idea, new project, or work on an existing one: see [CONTRIBUTING.md](CONTRIBUTING.md). Questions and ideas go through [GitHub issues](https://github.com/wxops-idp/wxops.github.io/issues) and [Discussions](https://github.com/orgs/wxops-idp/discussions).

## License

Apache-2.0 — see [LICENSE](LICENSE).
