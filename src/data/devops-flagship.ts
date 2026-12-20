export interface DevOpsKpiStat {
  label: string;
  detail: string;
}

export interface DevOpsPipelineStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface DevOpsScreenshot {
  id: string;
  tabLabel: string;
  title: string;
  src: string;
  width: number;
  height: number;
  caption: string;
}

export interface DevOpsChallenge {
  id: string;
  title: string;
  symptom: string;
  resolution: string;
  verifiedProof: string;
}

export const DEVOPS_FLAGSHIP = {
  slug: "production-devops-blueprint",
  title: "Production DevOps Blueprint",
  releaseTag: "v1.0.0",
  subtitle: "End-to-End Cloud-Native Delivery, DevSecOps & Observability-as-Code Platform",
  badges: ["Featured Flagship", "DevOps", "Cloud Infrastructure", "DevSecOps", "Kubernetes", "SRE"],
  links: {
    repo: "https://github.com/thesabbirbd/production-devops-blueprint",
    release: "https://github.com/thesabbirbd/production-devops-blueprint/releases/tag/v1.0.0",
    pr1: "https://github.com/thesabbirbd/production-devops-blueprint/pull/1",
    pr2: "https://github.com/thesabbirbd/production-devops-blueprint/pull/2",
    ciRun: "https://github.com/thesabbirbd/production-devops-blueprint/actions/runs/50645347757",
    caseStudy: "/projects/production-devops-blueprint",
  },
  kpis: [
    {
      label: "87% Coverage",
      detail: "Pytest 6/6 passed · Ruff, Hadolint & ShellCheck 0 warnings",
    },
    {
      label: "0 CRITICAL CVEs",
      detail: "132 MB multi-stage Alpine · UID 10001 non-root · read-only rootfs · 3 OS CVEs patched",
    },
    {
      label: "Multi-Arch + Cosign",
      detail: "linux/amd64 + linux/arm64 GHCR · CycloneDX SBOM · Keyless OIDC signing",
    },
    {
      label: "Zero-Trust AWS Deploy",
      detail: "No static keys, no SSH :22 · GitHub OIDC -> AWS SSM + /health auto-rollback + IMDSv2",
    },
    {
      label: "7-Service Observability",
      detail: "Prometheus (15d), Loki (7d), Alloy, Node Exporter, cAdvisor, Alertmanager v0.27.0, Grafana :3000 only exposed",
    },
    {
      label: "K8s + Helm v3 + IaC",
      detail: "Zero-downtime kind rollout (maxUnavailable: 0, HPA 2–5) · Terraform S3 native lockfile (7 resources via LocalStack) · Ansible hardening",
    },
  ] satisfies DevOpsKpiStat[],
  pipelineStages: [
    {
      id: "app",
      step: "01",
      title: "FastAPI + Hardened Alpine",
      summary: "Production Python service in a 132 MB non-root multi-stage container.",
      deliverables: ["/", "/health", "/metrics", "JSON stdout logs", "SIGTERM 503 drain", "132 MB UID 10001 non-root"],
    },
    {
      id: "ci",
      step: "02",
      title: "Security-Gated CI",
      summary: "Every PR & push blocked unless code, Dockerfiles, scripts, and CVEs pass.",
      deliverables: ["Ruff", "Pytest >= 80%", "Hadolint", "ShellCheck", "Helm Lint", "Trivy fail-on-CRITICAL"],
    },
    {
      id: "supply-chain",
      step: "03",
      title: "Signed Supply Chain",
      summary: "Reproducible multi-architecture builds with verifiable provenance.",
      deliverables: ["Buildx linux/amd64 + arm64", "GHCR sha-xxx & v1.0.0", "CycloneDX SBOM", "Keyless Sigstore Cosign"],
    },
    {
      id: "iac-k8s",
      step: "04",
      title: "IaC & Orchestration",
      summary: "Parameterized AWS Terraform, zero-SSH OIDC deploy, Helm v3 & Ansible.",
      deliverables: ["Terraform staging/prod .tfvars", "S3 native lockfile (LocalStack)", "AWS OIDC -> SSM", "K8s kind + Helm v3 + HPA", "Ansible hardening"],
    },
    {
      id: "observability",
      step: "05",
      title: "Observability-as-Code",
      summary: "Zero-click monitoring, logs, alerts, and automated Bash health daemon.",
      deliverables: ["3 JSON dashboards", "4 alert rules", "Alloy -> Loki", "5m systemd timer + webhook"],
    },
  ] satisfies DevOpsPipelineStage[],
  screenshots: [
    {
      id: "app-overview",
      tabLabel: "Application + Loki Logs",
      title: "Live Request Rate, 500 Spike Visibility & Correlated Loki JSON Logs",
      src: "/images/devops/app-overview.png",
      width: 1024,
      height: 735,
      caption: "Live request rate, 500 spike visibility & correlated Loki JSON logs side-by-side.",
    },
    {
      id: "cadvisor",
      tabLabel: "cAdvisor Containers",
      title: "Live Container CPU & RAM Telemetry via cAdvisor v0.52.1",
      src: "/images/devops/cadvisor-metrics.png",
      width: 1024,
      height: 735,
      caption: "Live container CPU/RAM metrics via cadvisor:v0.52.1 on Ubuntu cgroup v2.",
    },
    {
      id: "host-metrics",
      tabLabel: "Host System Metrics",
      title: "Node Exporter CPU, Memory, Disk & Network Telemetry",
      src: "/images/devops/host-metrics.jpg",
      width: 1024,
      height: 627,
      caption: "Node Exporter CPU, memory, disk & network telemetry on the host machine.",
    },
  ] satisfies DevOpsScreenshot[],
  challenges: [
    {
      id: "trivy-cve",
      title: "Patched 3 Real CRITICAL OS CVEs in PR #1",
      symptom: "Trivy security gate blocked PR #1 with CRITICAL vulnerabilities in libcrypto3, libssl3, and sqlite-libs inside the Alpine base layer.",
      resolution: "Pinned base image to python:3.12.8-alpine3.21 and applied apk upgrade --no-cache during the build stage without drifting to :latest.",
      verifiedProof: "Trivy CRITICAL count dropped to 0 and stayed green in CI.",
    },
    {
      id: "alloy-river",
      title: "Fixed Grafana Alloy River Crash-Loop",
      symptom: "Grafana Alloy entered a restart loop due to a River selector syntax error when targeting Docker stdout containers.",
      resolution: "Corrected the River relabel/selector block and verified live structured JSON log ingestion into Loki.",
      verifiedProof: "Correlated FastAPI JSON logs rendered live alongside request latency graphs in Grafana.",
    },
    {
      id: "cadvisor-cgroupv2",
      title: "Resolved Ubuntu cgroup v2 + containerd Blank cAdvisor Metrics",
      symptom: "Container CPU and memory graphs appeared blank on modern Ubuntu Docker/moby hosts using unified cgroup v2.",
      resolution: "Upgraded to cadvisor:v0.52.1 with cgroup: host namespace alignment and mounted /run/containerd/containerd.sock.",
      verifiedProof: "Per-container CPU, RSS memory, and OOM headroom charts populated cleanly.",
    },
  ] satisfies DevOpsChallenge[],
  deliverablesSummary: [
    "7 Core Steps: Hardened FastAPI Alpine container, Security CI, Multi-Arch GHCR + SBOM + Cosign, Terraform AWS IaC (validated via LocalStack), Zero-SSH AWS OIDC -> SSM + rollback, 7-Service Observability-as-Code, and systemd 5m Bash health monitor.",
    "5 Production Bonuses: Kubernetes (kind) zero-downtime rolling updates + HPA (2–5), Helm v3 multi-environment chart + Helm Lint CI, Parameterized Terraform staging/prod + S3 native state lockfile, Ansible server hardening playbook, and Live Grafana + Loki + cAdvisor telemetry proof.",
  ],
  resumeBullets: [
    "Architected a hardened FastAPI microservice (/, /health, /metrics, JSON stdout logging, SIGTERM graceful drain, 87% pytest coverage) inside a 132 MB multi-stage Alpine Docker image (non-root UID 10001, read-only rootfs, cap_drop: ALL), patching 3 CRITICAL CVEs detected by Trivy (0 CRITICAL verified).",
    "Engineered security-gated GitHub Actions CI/CD pipelines (Ruff, Pytest, Hadolint, ShellCheck, Helm Lint, Trivy) with multi-arch (amd64/arm64) GHCR builds, CycloneDX SBOM generation, keyless OIDC Cosign image signing, and zero-SSH AWS OIDC + SSM EC2 deployment with automated /health smoke-test rollback.",
    "Provisioned parameterized staging/production AWS infrastructure via Terraform (S3 native lockfile state, IMDSv2, least-privilege IAM, CloudWatch Logs retention; validated via LocalStack) alongside Kubernetes (kind) manifests & a Helm v3 chart demonstrating zero-downtime rolling updates (maxUnavailable: 0), CPU HPA, and kubectl rollout undo.",
    "Deployed a 7-component Observability-as-Code stack (Prometheus, Grafana, Loki, Grafana Alloy, Node Exporter, cAdvisor, Alertmanager) with 3 auto-provisioned JSON dashboards, 4 alert rules, and strict network isolation (only Grafana :3000 exposed), plus a 0-warning ShellCheck Bash health monitor (systemd 5m timer, log rotation, webhook alerts) and Ansible server-hardening playbook.",
  ],
} as const;
