// The control planes we are building. Layers change rarely, so they live in
// code; the projects inside them are markdown files in content/projects/.
// A layer with no project yet shows "No project here yet" on the landscape.
// Each layer is written in English and in Vietnamese (`vi`).

export type Layer = {
  id: string
  name: string
  description: string
  vi: { name: string; description: string }
}

export const layers: Layer[] = [
  {
    id: 'agentic',
    name: 'Agentic',
    description: 'A control plane for AI agents running on Kubernetes.',
    vi: {
      name: 'Agentic',
      description: 'Control plane cho các AI agent chạy trên Kubernetes.',
    },
  },
  {
    id: 'networking',
    name: 'Networking',
    description: 'A control plane for how workloads and clusters connect.',
    vi: {
      name: 'Mạng',
      description: 'Control plane cho cách workload và cluster kết nối với nhau.',
    },
  },
  {
    id: 'security',
    name: 'Security',
    description: 'Who may log in, what they may do, and the guardrails around it.',
    vi: {
      name: 'Bảo mật',
      description: 'Ai được đăng nhập, được làm gì, và các rào chắn xung quanh.',
    },
  },
]
