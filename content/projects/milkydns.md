---
name: MilkyDNS
layer: networking
status: Alpha
tagline: Call a service in another Kubernetes cluster by its name, encrypted, and only from the clusters you choose.
docs: https://wxops-idp.github.io/MilkyDNS
repo: https://github.com/wxops-idp/MilkyDNS
features:
  - title: Sharing by name
    text: One resource shares a service, and names the port and the clusters that may call it. The application calls an ordinary HTTP or gRPC address.
  - title: Mutual TLS between clusters
    text: Every cluster proves who it is with a certificate of your own CA. A cluster that is not on the list gets a 403.
  - title: No joined networks
    text: No VPN, no tunnel and no sidecar. Clusters can even use the same address ranges, and only port 443 of a gateway has to be reached.
  - title: A hub without keys
    text: The hub only keeps the list of members, and each cluster pulls it. Calls go straight from cluster to cluster, also while the hub is down.
demoCaption: From two new clusters to a refused stranger. Every command is real, only the waiting is cut out.
diagramCaption: Orange lines are what MilkyDNS creates. Red dashed lines are mutual TLS, between the clusters and to the hub. Black dashed lines are set up once, by hand or by automation.
diagramAlt: "MilkyDNS: a hub with the member list, and two clusters where a pod in one calls a service in the other, from Traefik to Traefik over mutual TLS"
---

Your GPUs are in one cluster, and the applications that need them are in others. With MilkyDNS, a pod simply calls `http://vllm.ai-suite.gpu.wxops.internal`, and the team that owns the service decides which clusters get in.

There are three resources in the `wxops.cloud` API group, reconciled by Crossplane: `XFleet` lists the clusters that belong together, `XCluster` joins one of them, and `XServiceExport` shares a service. Traefik carries the calls and CoreDNS answers the names, so nothing new sits beside your pods.

It is tested on kind, and between two k3s clusters on the internet, one of them at home behind NAT. This first version is for HTTP and gRPC, and needs Traefik v3.8 or newer as the gateway. The docs have four demos to try: a web server, central monitoring, secrets, and Argo CD Agent.
