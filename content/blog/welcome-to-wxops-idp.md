---
title: Welcome to W'xOps IDP
date: 2026-12-09
summary: What the W'xOps IDP community is, and why we build control planes for Kubernetes with Crossplane.
---

W'xOps IDP is a community and an organization building open-source **control planes for agentic, networking and security in Kubernetes**, for Internal Developer Platforms.

## A change of direction

W'xOps IDP started as one product: a portal that tried to be the whole platform. That portal is now archived, and we are doing it differently.

Instead of one large system, we build **small projects that each do one job well**. You can adopt one without the others, and they fit together when you want a complete platform.

## Why Crossplane

W'xOps IDP is an independent community. We build with [Crossplane](https://www.crossplane.io) and the wider cloud native ecosystem, including the tools in the [CNCF landscape](https://landscape.cncf.io), because we like what they make possible. We are not affiliated with or endorsed by them, and the credit for those projects belongs to their own communities.

A control plane is a good fit for a platform: you describe what you want as Kubernetes resources, and a controller keeps reality matching it. Crossplane lets us ship that as a small, versioned API, with Git as the source of truth, rather than as yet another service to run. And we would rather build on the tools you already operate than replace them.

## What to expect

- **Focused projects.** Each one has a short description, a demo, its core features and its own documentation.
- **Open by default.** Everything is Apache-2.0, developed in the open on [GitHub](https://github.com/wxops-idp).
- **Real, not slideware.** Demos run real commands, and the docs say what a project does not do.

## Where we are

The first project is [PerAuth](/projects/perauth/), in the security control plane: it turns your Git teams into Kubernetes access. It is in alpha, and it is the only project in the landscape today. The agentic and networking control planes are next. We would rather show one thing that works than a map full of promises.

## Join in

Try a project, open an issue, or tell us what is missing from your platform. Questions and ideas go in [GitHub Discussions](https://github.com/orgs/wxops-idp/discussions).
