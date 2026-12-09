---
name: PerAuth
layer: security
status: Alpha
version: v0.1.0
tagline: Your Git organisation decides who logs in and what they may do in Kubernetes.
docs: https://wxops-idp.github.io/PerAuth
repo: https://github.com/wxops-idp/PerAuth
features:
  - title: Authentication
    text: People log in through Dex and Pinniped, with their Git teams as groups.
  - title: Authorization
    text: Personas collect teams, users and agents, and bind each to its roles, namespace by namespace.
  - title: Validation policies
    text: Guardrails stop what roles alone cannot, as ValidatingAdmissionPolicies or Kyverno policies.
demoCaption: From a new kind cluster to two developers' requests, checked by RBAC and guardrails. Every command is real.
diagramCaption: Solid lines are a request at runtime. Blue dashed lines are what PerAuth generates — the roles, the admission policies and the secret sync.
diagramAlt: "PerAuth: from the Git host's teams to Kubernetes authentication, authorization and validation policies"
---

PerAuth turns your Git teams into Kubernetes access, and does three things only: authentication, authorization and validation policies.

Everything is a resource in the `wxops.cloud` API group, reconciled by Crossplane. Your secret backend, ingress and certificates stay yours.
