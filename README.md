# FluxGate - High-Performance API Gateway

A demo control dashboard for an API gateway with dynamic routes, rate limits, API keys, analytics, and upstream health.

## Demo Goal

Build a local dashboard that models the management surface of a production API gateway before implementing the Go proxy.

## First Version

The first working demo should include:

- Gateway overview metrics.
- Route configuration table.
- API key and rate-limit status.
- Latency and error analytics.
- Upstream health panel.
- Mock request log.

## Planned Stack

- Next.js web demo first
- TypeScript
- Tailwind CSS
- Mock local data first
- Go proxy later
- Redis rate limits later
- PostgreSQL analytics later

## Project Rule

Build this slowly in small commits. Each commit should represent one clear step.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Current Demo Features

- Gateway overview cards.
- Dynamic route configuration table.
- API key rate-limit usage panel.
- Upstream health panel.
- Latency and error metrics.
- Mock request log.

## Architecture

```text
app/
  layout.tsx              Root metadata and layout
  page.tsx                FluxGate dashboard screen
lib/
  gateway-data.ts         Mock routes, keys, upstreams, logs, metrics helpers
```

## Later Integrations

- Add Go reverse proxy core.
- Add Redis token bucket rate limiting.
- Add JWT/JWKS validation middleware.
- Add PostgreSQL analytics pipeline.
- Add Prometheus metrics and k6 load tests.
