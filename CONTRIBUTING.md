# Contributing to W'xOps IDP

W'xOps IDP is an independent, open-source community. Everyone is welcome, whether you fix a typo or build a whole project. This page is the short version of how to take part. If anything here is unclear, that is a bug in this page: tell us.

## I have a question or want to say hello

Ask in [GitHub Discussions](https://github.com/orgs/wxops-idp/discussions). No question is too small. There is no email address: everything happens on GitHub, and no mailbox is read.

## I found a bug, or I have an idea for a feature

1. Look through the [existing issues](https://github.com/wxops-idp/wxops.github.io/issues) first, in case someone already raised it.
2. If not, [open an issue](https://github.com/wxops-idp/wxops.github.io/issues/new/choose) and pick the form that fits. A few lines are enough.

**Which repository?** The rule is simple:

| It is about… | Open it in… |
| --- | --- |
| The website, the landscape, the blog, the community | this repository (`wxops.github.io`) |
| One project, for example PerAuth | that project's own repository |

Every project is listed on the website with a link to its repository, and all of them are in the [organization](https://github.com/wxops-idp).

## I want to contribute to a specific project

Go to that project's repository and read its `README` and `CONTRIBUTING` file, if it has one. Each project is small and has its own way to build and test. Good first steps:

- Try the project and report what was confusing.
- Fix or improve its documentation.
- Pick an open issue and say you would like to work on it.

## I want to improve the website or write a blog post

Changes are pull requests. The site is a Next.js app, and the content is markdown.

```bash
npm install
npm run dev        # http://localhost:3000
```

- **A blog post:** add a markdown file to [`content/blog/`](content/blog/).
- **A translation fix:** edit [`src/i18n/messages.ts`](src/i18n/messages.ts).
- **Anything else:** change the code, and run `npm run build` to check that it still builds.

The [README](README.md) explains each of these in more detail.

## I want to add my project to the landscape

A project is one markdown file, so adding it is a pull request. There is no form and nothing to configure in code:

1. Add `content/projects/<name>.md` (copy [`perauth.md`](content/projects/perauth.md)).
2. Add its icon, and optionally a demo (`.mp4` or `.gif`) and a diagram, to `public/projects/<name>/`.
3. Run `npm run build`. A mistake in the file fails the build with a message saying what to fix.
4. Open the pull request, with a sentence on what the project does.

A project fits when it is open source and is a control plane for Kubernetes that anyone can read, use and change. The landscape starts with three layers, **agentic, networking and security**, and the layers can grow. Crossplane is the usual choice, but kubebuilder, Operator SDK or another framework are welcome too. Not sure it fits? Ask in Discussions first.

## Pull requests

- Keep them small and focused. One idea per pull request is easiest to review.
- Say what you changed and why, in plain words.
- Fill in the pull request template. It asks how you are connected to what you add, and how you would like to be credited. We are happy to credit you.
- Promoting your own open-source project is fine, as long as you say so and it fits the landscape. Changes made mainly to advertise a product, a company or a service, or that link to sales pages and referral links, will be declined.
- Be kind. We are volunteers, and so are you.

By contributing you agree that your work is released under the [Apache-2.0 license](LICENSE), the same as the rest of the project.
