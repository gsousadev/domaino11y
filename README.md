# domaino11y

**Domain-oriented observability as code.** Dashboards, alerts and runbooks organized by business domain and written in the domain's own language, not by microservice.

> Status: concept stage. Nothing here is production-ready yet. The roadmap below shows what comes next.

## Why

Most observability setups mirror the deployment topology: one dashboard per service, one alert per pod. Product teams, however, think in domains (orders, checkout, onboarding). When a customer flow breaks, nobody can see which part of the domain is failing or what to do about it.

domaino11y proposes a small set of conventions that make observability speak the domain's [ubiquitous language](https://martinfowler.com/bliki/UbiquitousLanguage.html) (DDD), and tooling that keeps those conventions honest in CI.

## Core ideas

### Three pillars, always together
| Pillar | Purpose |
| --- | --- |
| Dashboard | See the problem |
| Alert | Be notified when it matters |
| Runbook | Know how to act |

A dashboard without an alert and a runbook is decoration.

### Three levels per domain
| Level | Question it answers | Examples |
| --- | --- | --- |
| N1 · Technical | Is it up and healthy? | Availability, latency, error rate |
| N2 · Functionality | Do the capabilities work? | Success rate per use case or endpoint |
| N3 · Business | Is the domain delivering value? | Conversion, funnel steps, throughput |

### Naming taxonomy
Every artifact follows a predictable name, so humans, tools and AI agents can find and validate it:

```
[Domain][Subdomain][Level] Name
```

For example: `[Orders][Checkout][N2] Payment authorization success rate`.

### Maturity levels
Teams progress through levels (Bronze → Silver → Gold → Diamond) instead of copying dashboards they don't understand.

## Roadmap

| Version | Scope |
| --- | --- |
| v0 | This README: concept, conventions and roadmap |
| v0.1 | Example TypeScript service (Fastify) instrumented with OpenTelemetry; Prometheus, Tempo and Grafana via docker compose; N1/N2/N3 dashboards, alerts and runbooks versioned as code; GitHub Actions with lint, tests and a taxonomy validator that fails PRs breaking the conventions |
| v0.2 | An AI agent that drafts dashboards and alerts from a domain description; CI validates its output; the agent itself is traced end to end |

The guiding principle for v0.2: **AI generates, the pipeline audits, observability proves.**

## Stack

Vendor-neutral by design: [OpenTelemetry](https://opentelemetry.io/), [Prometheus](https://prometheus.io/), [Grafana](https://grafana.com/oss/grafana/) and [Tempo](https://grafana.com/oss/tempo/). The conventions are meant to apply to any backend.

## License

To be defined.
