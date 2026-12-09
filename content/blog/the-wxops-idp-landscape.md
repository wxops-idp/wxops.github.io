---
title: Why W'xOps IDP — Purpose, Worth, and Ambition
date: 2026-12-09
summary: I archived the old W'xOps portal and chose an open way forward, with small control planes built in the open, and a place to learn, share, try and fail together.
---

> [!IMPORTANT]
> W'xOps IDP looks different now. This is the short story of why, what the landscape on the home page is for, and what I hope it can become, with your help.

## Why I changed

The first W'xOps was a portal. It was a visibility layer: it read the cluster, showed developers what they owned, and never wrote to it. I believed in that choice, and I still believe in the instinct behind it. Nothing is hidden, everything is reviewable, and Git is the source of truth.

What I wanted to change was the size. A portal is one big thing to adopt, run and keep up to date, and a platform team has to take all of it to get any of it. So I archived it. I kept the instinct and left the product behind.

The work now lives in small **control planes**. You describe what you want as Kubernetes resources, and a controller keeps reality matching it. These do write to the cluster, that is the point of them, but through resources you can read and review in Git.

There are two more reasons, and they are the ones that shaped the landscape.

**Platforms fail on adoption.** There are two articles I keep coming back to ([Internal Developer Platforms Are Booming, But Adoption Is Failing](https://hackernoon.com/internal-developer-platforms-are-booming-but-adoption-is-failing) and [IDPs Don't Solve the Ownership Problem. They Defer It.](https://www.rack2cloud.com/internal-developer-platform-ownership/)). What I take from them is to build for the people who use the platform, not only for the people who build it, and to keep every piece small enough to try without a big commitment.

**Code is cheap now, so there is more of it.** When services, and now AI agents, can be generated in an afternoon, writing them is no longer the hard part. The hard part is knowing what is running, who may do what, and what the guardrails are. That is the work of a control plane, and it is why **agentic** is one of the three layers.

## Why open source

I want this to be open, and not kept for enterprise. I think open source is the faster way to solve the many problems around Kubernetes, computing, and everything that sits next to them.

Shipping speed is changing. With AI agents and LLMs becoming popular, code, services and experiments appear faster than before, and so do the problems that come with them: more to run, more to secure, more to connect. One team, or one company, cannot keep up with that alone. In the open, a problem that one person meets on Monday can be solved, shared and improved by someone else on Tuesday. That is the speed I want, and it is why everything here is built where anyone can read it, use it and change it.

## A new look

A new direction needed a new face, so there is a new logo and a new thumbnail too.

![W'xOps IDP: Operation IDP, Internal Developer Platform, open source](/thumbnail.png)

The W logo is also the icon of this site, in the header and in the browser tab.

## What the landscape is, and is not

The landscape is my map. Projects are grouped into one layer per control plane:

- **Agentic**: a control plane for AI agents running on Kubernetes.
- **Networking**: a control plane for how workloads and clusters connect.
- **Security**: who may log in, what they may do, and the guardrails around it.

Each project gets a short description, a short demo, its core features and a link to its documentation. That is enough to decide whether it is worth your time. The [home page](/#projects) shows them as **Icons** (a click opens a popup) or as **Cards** (features and links up front).

It is not a marketplace and not a ranking. It does not say that Crossplane, the CNCF or the Linux Foundation endorse W'xOps IDP, because they do not, and the credit for their projects belongs to their own communities. And it is not a place to advertise. A project is listed because it is open source and it is a control plane that anyone can read, use and change.

> [!TIP]
> Your idea does not have to fit these three layers. The layers can grow, and a good project does not even need to be in this landscape. If you are building a control plane for some other Kubernetes problem, I would still like to hear about it.

## One idea, many tools

Most projects here are built on [Crossplane](https://www.crossplane.io), and I like it. But Crossplane is a choice, not a rule. What matters is the idea under it: the **reconcile loop**. You declare what you want, a controller watches what is really there, and it keeps closing the gap, again and again. [Kubernetes itself works this way](https://kubernetes.io/docs/concepts/architecture/controller/), and that one loop answers a surprising number of Kubernetes problems.

So build your control plane with whatever fits you: Crossplane, [kubebuilder](https://book.kubebuilder.io), [Operator SDK](https://sdk.operatorframework.io), or another framework. All of them are welcome here.

## Principles

- **Crossplane first, not Crossplane only.** Pick the framework that fits the problem.
- **Each project stands alone.** No project requires another one to be useful.
- **Git is the source of truth.** Changes are reviewable and reversible.
- **Your stack stays yours.** Projects build on tools you already run. [PerAuth](/projects/perauth/), for instance, builds on Dex, Pinniped and Crossplane, and leaves your secret backend, ingress and certificates alone.

## Where things are

One project so far: [PerAuth](/projects/perauth/), in the security layer, and it is in alpha. The agentic and networking layers are empty today. I would rather show one thing that works than a map full of promises.

> [!NOTE]
> Today W'xOps IDP is one person: me. I say it plainly because it is true, and because it is the reason I am asking for help.

The cost of small projects is also real. I do not give you a platform in one click. You choose which pieces you need and how they fit together. I think that is the right trade, but it is a trade.

## A place to learn

I want this to be a place to learn, share, try, fail and research. Not every experiment will work, and that is fine. A failed attempt that is written down helps the next person, so share those too, as a blog post, a Discussions thread or a pull request. A question you think is too small to ask is welcome here.

## The ambition

I am not trying to build the most complete platform there is. Complete platforms already exist, and they need whole teams to run.

The ambition is smaller, and also bigger. A platform team should be able to pick one project that solves one real problem, run it, trust it, and maybe pick another later. And I hope W'xOps IDP can grow, one day, into a community under the Linux Foundation, or into something bigger. It is not part of it today, and it will not get there alone. It needs help, and many people interacting: asking, trying, sharing, and building their own control planes next to mine.

**W'xOps IDP supports. The decision is yours. The infrastructure is yours. The platform is yours.**

## Join in

Every bit of interaction helps and is appreciated: a question, a reply to someone else's question, an issue, a small fix, a blog post about what you tried, a new project, or just a star on the repository.

> [!IMPORTANT]
> Everything happens on GitHub. Unlike the old version of W'xOps, there is no email address and no mailbox that I read or answer. Questions and ideas go in [GitHub Discussions](https://github.com/orgs/wxops-idp/discussions), bugs and requests in [Issues](https://github.com/wxops-idp/wxops.github.io/issues), and changes in pull requests.

The landscape is built from markdown files, so adding to it is a pull request, not a form. Add a file to [`content/projects`](https://github.com/wxops-idp/wxops.github.io/tree/main/content/projects) with a short description, your core features, links to your docs and repository, and an icon, and it appears on the site. The [contributing guide](https://github.com/wxops-idp/wxops.github.io/blob/main/CONTRIBUTING.md) has the steps for a fix, an idea, a blog post, a new project, or help on an existing one.
