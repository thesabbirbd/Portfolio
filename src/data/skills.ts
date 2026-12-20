export interface SkillItem {
  name: string;
  context: string;
  level?: "Foundational" | "Hands-on" | "Active Focus";
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  tagline: string;
  color: "cyan" | "purple" | "emerald" | "blue";
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "it-support",
    title: "IT Support & Systems",
    icon: "Wrench",
    tagline: "Troubleshooting, diagnostics and day-to-day support",
    color: "emerald",
    skills: [
      { name: "Hardware Troubleshooting", context: "Diagnosing and repairing desktop hardware failures (MR Computer)", level: "Hands-on" },
      { name: "Software Troubleshooting", context: "L1/L2 support for the Netfee ISP billing platform (Shunno IT)", level: "Hands-on" },
      { name: "System Diagnostics", context: "OS errors, driver issues and LAN connectivity problems", level: "Hands-on" },
      { name: "PC Setup & Maintenance", context: "Installing and maintaining operating systems, software and peripherals", level: "Hands-on" },
      { name: "Basic System Administration", context: "Users, packages and services on Linux and Windows machines", level: "Hands-on" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "Server",
    tagline: "APIs, validation and relational data modelling",
    color: "blue",
    skills: [
      { name: "Python", context: "Primary language for APIs, automation, and data scripting", level: "Active Focus" },
      { name: "FastAPI", context: "Asynchronous RESTful APIs with Pydantic validation", level: "Active Focus" },
      { name: "REST APIs", context: "Resource design, routing and JSON schemas", level: "Active Focus" },
      { name: "PostgreSQL", context: "Relational data modeling, connection pooling, and indexing", level: "Active Focus" },
      { name: "Redis", context: "Caching layer in FastAPI prototypes", level: "Hands-on" },
      { name: "Node.js", context: "Working knowledge for small scripts and tooling", level: "Foundational" },
    ],
  },
  {
    id: "devops",
    title: "CI/CD, Containers & DevSecOps",
    icon: "Container",
    tagline: "Multi-stage containers, supply-chain security and Kubernetes",
    color: "cyan",
    skills: [
      { name: "Docker & Multi-Stage Builds", context: "132 MB non-root Alpine containers, read-only rootfs, cap_drop: ALL & Compose", level: "Active Focus" },
      { name: "Kubernetes & Helm v3", context: "kind rolling updates (maxUnavailable: 0), CPU HPA (2–5), RBAC & multi-env charts", level: "Active Focus" },
      { name: "GitHub Actions & Trivy", context: "Security-gated CI pipelines (Ruff, Pytest, Hadolint, ShellCheck, CVE scanning)", level: "Active Focus" },
      { name: "Sigstore Cosign & SBOM", context: "Multi-arch (amd64/arm64) GHCR builds, CycloneDX SBOM & keyless OIDC signing", level: "Hands-on" },
      { name: "Linux & Bash Scripting", context: "Ubuntu administration, set -euo pipefail health daemons, systemd timers & Nginx", level: "Hands-on" },
    ],
  },
  {
    id: "observability",
    title: "Observability & SRE",
    icon: "Activity",
    tagline: "Metrics, structured logs, provisioning and incident response",
    color: "emerald",
    skills: [
      { name: "Prometheus & Alertmanager", context: "PromQL queries, 15-day retention & 4 automated alert rules (v0.27.0)", level: "Active Focus" },
      { name: "Grafana & Loki", context: "Provisioning-as-Code JSON dashboards, LogQL & Grafana Alloy log streaming", level: "Active Focus" },
      { name: "Node Exporter & cAdvisor", context: "Host telemetry and cadvisor:v0.52.1 Ubuntu cgroup v2 container metrics", level: "Hands-on" },
    ],
  },
  {
    id: "networking",
    title: "Networking & NOC",
    icon: "Network",
    tagline: "Packet flow, routing and network monitoring",
    color: "emerald",
    skills: [
      { name: "TCP/IP & DNS", context: "Core packet flow understanding, subnetting, and name resolution", level: "Hands-on" },
      { name: "DHCP & Routing", context: "Address assignment and static/dynamic routing basics", level: "Hands-on" },
      { name: "Wireshark", context: "Packet captures alongside ping and traceroute for diagnostics", level: "Hands-on" },
      { name: "NOC Surveillance", context: "Assisting NOC staff with link-failure diagnostics and customer connection issues (Shunno IT)", level: "Hands-on" },
      { name: "MikroTik Routing", context: "RouterOS configuration, bandwidth queues and firewall rules in a home lab", level: "Hands-on" },
      { name: "Cisco Networking", context: "Packet Tracer simulations, VLANs, and routing fundamentals", level: "Foundational" },
      { name: "Traffic Analysis", context: "Diagnosing bottlenecks, latency, and packet drops", level: "Hands-on" },
    ],
  },
  {
    id: "ai-data",
    title: "AI, Data & Local Systems",
    icon: "Brain",
    tagline: "Local inference and practical data analysis",
    color: "purple",
    skills: [
      { name: "Ollama", context: "Deploying and managing offline LLM inference locally", level: "Active Focus" },
      { name: "Local AI & Quantization", context: "Running lightweight GGUF models on dedicated GPUs", level: "Active Focus" },
      { name: "Python Data Science", context: "Data manipulation and cleaning via Pandas and NumPy", level: "Hands-on" },
      { name: "Data Visualization", context: "Actionable charting and trends with Matplotlib and Seaborn", level: "Hands-on" },
      { name: "AI-assisted Development", context: "Using AI tools to prototype, document and automate workflows", level: "Hands-on" },
      { name: "Model Experimentation", context: "Comparing small local models for specific tasks", level: "Hands-on" },
      { name: "RAG Concepts", context: "Retrieval-augmented generation — studied, early experiments", level: "Foundational" },
      { name: "AI in Immersive Technology", context: "NSDA Level-6 training (360 hours, 2026)", level: "Foundational" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure & IaC",
    icon: "Cloud",
    tagline: "AWS zero-SSH deployments, Terraform state & Ansible hardening",
    color: "blue",
    skills: [
      { name: "AWS (EC2, IAM, OIDC, SSM, S3)", context: "Zero-SSH GitHub OIDC -> SSM deployments, IMDSv2 & CloudWatch Logs", level: "Active Focus" },
      { name: "Terraform & LocalStack", context: "Parameterized staging/prod .tfvars & S3 native lockfile (validated via LocalStack)", level: "Active Focus" },
      { name: "Ansible & VPS Admin", context: "Server hardening playbooks, UFW/SSH config & Ubuntu reverse proxies", level: "Hands-on" },
    ],
  },
  {
    id: "creative",
    title: "Creative Technology",
    icon: "Video",
    tagline: "Live production, photography and post-production",
    color: "purple",
    skills: [
      { name: "OBS Studio", context: "Multi-camera live streaming and virtual signal routing", level: "Hands-on" },
      { name: "Adobe Premiere Pro", context: "Editing, pacing and colour correction", level: "Hands-on" },
      { name: "DaVinci Resolve", context: "Color grading, timeline editing and video mastering", level: "Hands-on" },
      { name: "360° Photography", context: "Spherical captures for Google Street View and virtual tours", level: "Hands-on" },
      { name: "Photography & Videography", context: "Event and campaign shoots, framing and lighting", level: "Hands-on" },
      { name: "Social Media Marketing", context: "Content for digital campaigns (Aditi)", level: "Hands-on" },
    ],
  },
  {
    id: "hardware",
    title: "Hardware & Electronics",
    icon: "Cpu",
    tagline: "Power units, audio circuits and GPU tuning",
    color: "emerald",
    skills: [
      { name: "GPU VRAM Tuning", context: "Optimizing dedicated GPU resources for offline model loading", level: "Hands-on" },
      { name: "DIY UPS Systems", context: "Custom backup power packs for uninterrupted workstation power", level: "Hands-on" },
      { name: "Solar Setups", context: "Off-grid DC charging and solar storage systems", level: "Hands-on" },
      { name: "Transistor Amplifiers", context: "Assembling discrete multi-transistor audio amplifier circuits", level: "Hands-on" },
    ],
  },
];

export interface AtsSkillGroup {
  id: string;
  label: string;
  items: string;
}

export const DEVOPS_ATS_SKILL_GROUPS: AtsSkillGroup[] = [
  {
    id: "cloud-iac",
    label: "Cloud & Infrastructure as Code",
    items: "AWS (EC2, VPC, IAM, OIDC, Systems Manager/SSM, CloudWatch Logs, S3), Terraform (Remote State & Native Locking), LocalStack, Ansible (Server Hardening & Automation)",
  },
  {
    id: "containers-k8s",
    label: "Containers & Orchestration",
    items: "Docker (Multi-Stage Builds, Non-Root, Read-Only RootFS), Docker Compose, Kubernetes (kind, Rolling Updates, Probes, HPA, RBAC/SecurityContext), Helm v3 (Multi-Environment Charts)",
  },
  {
    id: "cicd-devsecops",
    label: "CI/CD & DevSecOps",
    items: "GitHub Actions, Multi-Arch Builds (linux/amd64, linux/arm64), GHCR, Trivy (CVE Scanning), Hadolint, ShellCheck, CycloneDX SBOM, Sigstore Cosign (Keyless OIDC Signing)",
  },
  {
    id: "observability-sre",
    label: "Observability & SRE",
    items: "Prometheus (PromQL, Alerting Rules), Alertmanager, Grafana (Provisioning as Code, JSON Dashboards), Loki (LogQL, Low-Cardinality Indexing), Grafana Alloy, Node Exporter, cAdvisor",
  },
  {
    id: "backend-linux",
    label: "Backend, Scripting & Linux",
    items: "Python (FastAPI, Pytest, Ruff), Bash Scripting (set -euo pipefail, Log Rotation, Webhooks), Ubuntu Linux, systemd Services/Timers, Cron, Networking & Troubleshooting",
  },
];
