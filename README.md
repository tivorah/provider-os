# Provider.ai

The connected platform for Australian NDIS providers.

This repository contains the first production-oriented product slice:

- a modern, responsive provider workspace;
- dashboard metrics, roster overview, compliance attention and AI briefing;
- secure organisation registration and sign-in using Argon2id and HTTP-only sessions;
- PostgreSQL schema and tracked SQL migrations;
- tenant-scoped jobs, candidates, employees, invitations and audit events;
- a purpose-built NDIS recruitment pipeline with job and candidate creation;
- drag-and-drop candidate progression and candidate-to-employee conversion;
- TanStack Query server state and Hookstate navigation state;
- Fastify security headers, CORS, rate limiting, request IDs and schema validation.

## Applications

- `provider-ai-api` — Node.js, TypeScript and Fastify API
- `provider-ai-web` — React, TypeScript and Vite web application
- `provider-ai-mobile` — React Native worker application (next delivery stream)

The React Native worker application has its own top-level project boundary and will be scaffolded after identity, persistence, participant and roster schemas are established.

## Run locally

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

The web application defaults to mock mode. It makes no backend requests and stores prototype changes in browser `localStorage`.

The current frontend prototype includes:

- a configurable overview with drag-and-drop widgets;
- Provider Launchpad for the journey from setup to service delivery;
- participant 360 profiles, plan utilisation, goals and care alerts;
- workforce directory, onboarding readiness, capacity and credentials;
- a weekly operational roster with coverage, warnings and margin guard;
- recruitment jobs, candidates, drag-and-drop stages and hiring;
- NDIS practice-standard evidence coverage and audit readiness;
- claims, invoices, payer mix, revenue and labour analytics;
- shared inbox, contextual communications and attachments;
- integration marketplace for accounting, payroll, email, SMS and documents;
- global command navigation with `⌘ K` or `Ctrl K`;
- responsive layouts for desktop, tablet and mobile.

Demo login:

```text
Email:    demo@provider.ai
Password: Provider123!
```

Use **Mock data · Reset** in the top bar to restore the demonstration workspace.

Recruitment is a native Provider.ai capability, not an Employment Hero dependency. The active board only contains candidates still being assessed. Accepted offers move into People onboarding; rejected and withdrawn candidates move to the archive. A payroll connector such as KeyPay or another certified payroll product can be added later without outsourcing the recruitment workflow.

```bash
npm run dev       # web prototype only, using mock data
npm run dev:web   # web prototype only
npm run dev:api   # Fastify only
npm run dev:all   # web and Fastify together
```

To deliberately connect the web later, create `provider-ai-web/.env.local` containing `VITE_DATA_MODE=api` and restart Vite.

## Persistent PostgreSQL development

Start PostgreSQL:

```bash
docker compose up -d postgres
```

Create the API environment file from `provider-ai-api/.env.example`, set a random `AUTH_SECRET`, then apply migrations:

```bash
set -a
source provider-ai-api/.env
set +a
npm run db:migrate --workspace @provider-ai/api
npm run dev
```

Production refuses to start without both `DATABASE_URL` and `AUTH_SECRET`.

### Aiven PostgreSQL

The backend accepts an Aiven PostgreSQL Service URI through `DATABASE_URL`. Keep TLS verification enabled:

```text
postgres://avnadmin:PASSWORD@YOUR-HOST.aivencloud.com:PORT/defaultdb?sslmode=require
```

Keep the real URL only in `provider-ai-api/.env` or the hosting provider’s secret manager. Never prefix it with `VITE_`, place it in the web project, or commit it.

## Verify

```bash
npm run typecheck
npm test
npm run build
```

## Current implementation boundary

The foundation now includes PostgreSQL persistence, authentication, organisation roles, recruitment, employee conversion and audit events. Before production use it still needs:

1. email verification, password recovery, MFA and invitation acceptance;
2. branch/team and record-level permission rules;
3. participant, credential and roster domain schemas;
4. secure object storage and malware scanning for documents;
5. integration credential encryption and background jobs;
6. Xero OAuth 2.0 and idempotent invoice/contact synchronisation.

## Xero integration approach

Provider.ai will treat Xero as an accounting destination, not the operational source of truth.

- Provider.ai owns shifts, timesheets, NDIS support lines and claim state.
- Approved invoices are queued and synchronised to Xero.
- Xero contact, invoice, payment and credit-note identifiers are stored as external references.
- OAuth refresh tokens are encrypted with a managed key service.
- Webhooks and scheduled reconciliation update local projections.
- Every outbound mutation has an idempotency key and retry policy.
- Rate-limit headers and `Retry-After` are respected per Xero tenant.
- Xero-derived data is excluded from AI model training.

See [PROVIDER_AI_PRODUCT_PLAN.md](./PROVIDER_AI_PRODUCT_PLAN.md) for the full roadmap.
