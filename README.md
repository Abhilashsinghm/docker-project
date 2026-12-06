# Hardened Multi-Container DevSecOps Stack (Docker + Nginx + Node.js)

[![Docker DevSecOps CI](https://github.com/Abhilashsinghm/docker-project/actions/workflows/docker-devsecops-ci.yml/badge.svg)](https://github.com/Abhilashsinghm/docker-project/actions/workflows/docker-devsecops-ci.yml)

Production-hardened two-tier container architecture featuring an unprivileged **Nginx** reverse proxy fronting a zero-dependency **Node.js 20** microservice on an isolated internal Docker network, validated through **Hadolint**, **Trivy**, and **Gitleaks**.

---

## Architecture

```text
Client (:8080)
   │
   ▼  [frontend bridge network]
nextops-proxy (nginxinc/nginx-unprivileged:1.27-alpine)
   │  rate limiting + security headers + read-only rootfs
   ▼  [backend internal bridge network — no external egress]
nextops-service (node:20.18-alpine3.20, non-root appuser, port 3000)
```

---

## Security Controls Implemented

| Control | Implementation |
| :--- | :--- |
| **Non-Root Execution** | Both containers run as non-root users (`appuser` and `nginx` UID 101) |
| **Read-Only Root Filesystem** | `read_only: true` with `noexec,nosuid` `tmpfs` mounts only where needed |
| **Capability Dropping** | `cap_drop: [ALL]` and `no-new-privileges:true` on every service |
| **Network Segmentation** | `backend` network is `internal: true`; only `proxy` exposes port `8080` |
| **Resource Guardrails** | Explicit CPU (`0.25` / `0.50`) and memory (`64m` / `128m`) limits |
| **Shift-Left CI Gates** | Unit tests, `hadolint`, `docker compose config -q`, Trivy image scan, Gitleaks |

---

## Quick Start

```bash
# Run unit tests locally
cd app && npm test

# Build and start hardened stack
docker compose up -d --build

# Verify proxy & backend health
curl http://localhost:8080/nginx-health
curl http://localhost:8080/healthz
curl http://localhost:8080/api/info
```

---

## Author

**Abhilash Singh** — Senior Azure Cloud & DevSecOps Engineer
