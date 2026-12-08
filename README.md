# VivaWorkbench

The connected platform for Australian NDIS providers.

This repository is being rebuilt against the September 2026 VivaWorkbench NDIS PRD. The production foundation currently includes:

- a modern, responsive provider workspace;
- a fixed, role-aware operating home, roster overview, compliance attention and contextual AI briefing;
- Better Auth registration and sign-in using Argon2id, database sessions, HTTP-only web cookies, and revocable mobile bearer tokens;
- PostgreSQL schema and tracked SQL migrations;
- tenant-scoped jobs, candidates, employees, participants, invitations and audit events;
- a purpose-built NDIS recruitment pipeline with job and candidate creation;
- drag-and-drop candidate progression and candidate-to-employee conversion;
- TanStack Query server state and Hookstate navigation state;
- Fastify security headers, CORS, rate limiting, request IDs and schema validation.

## Applications

- `vivaworkbench-api` — Node.js, TypeScript and Fastify API
- `vivaworkbench-web` — React, TypeScript and Vite web application
- `vivaworkbench-mobile` — Expo worker roster and shift-note application

The web and mobile apps share the authenticated, tenant-scoped API. The worker app has a focused assigned-roster and reviewed shift-note flow.

## Run locally

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev:all
```

Open `http://localhost:5173`.

The web application defaults to API mode. Start the API and a migrated PostgreSQL database before signing in. Set `VITE_DATA_MODE=mock` only for isolated prototype work; mock data is not a production fallback.

The optional mock frontend prototype includes:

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

Mock-mode demo login (not an API account):

```text
Email:    demo@vivaworkbench.com
Password: Provider123!
```

In mock mode, use **Mock data · Reset** in the top bar to restore the demonstration workspace.

Recruitment is a native VivaWorkbench capability, not an Employment Hero dependency. The active board only contains candidates still being assessed. Accepted offers move into People onboarding; rejected and withdrawn candidates move to the archive. A payroll connector such as KeyPay or another certified payroll product can be added later without outsourcing the recruitment workflow.

```bash
npm run dev       # web, configured for API mode
npm run dev:web   # web only
npm run dev:api   # Fastify only
npm run dev:all   # web and Fastify together
```

The live web workspace currently covers participants, people, recruitment, roster, finance record review, and basic settings. Prototype-only destinations are hidden in API mode.

## Persistent PostgreSQL development

Start PostgreSQL:

```bash
docker compose up -d postgres
```

Create the API environment file from `vivaworkbench-api/.env.example`, set a random `AUTH_SECRET`, then apply migrations:

```bash
set -a
source vivaworkbench-api/.env
set +a
npm run db:migrate --workspace @vivaworkbench/api
npm run dev:all
```

Seed only a local development database with synthetic records:

```bash
SEED_DEMO_DATA=true SEED_ADMIN_PASSWORD='your-own-strong-local-password' npm run db:seed --workspace @vivaworkbench/api
```

The seed skips an existing Harbour Care workspace and refuses databases containing other organisations. It does not reset account passwords or roles. See [local demo accounts](./docs/SEEDED_LOGIN_ACCOUNTS.md).

For mobile, set `EXPO_PUBLIC_API_URL` in `vivaworkbench-mobile/.env` to the API address reachable from the device, then run `npm run start --workspace @vivaworkbench/mobile`. AI note drafting is optional and configured only on the API; see [mobile setup](./vivaworkbench-mobile/README.md).

Production refuses to start without `DATABASE_URL`, a strong `AUTH_SECRET`, and `BETTER_AUTH_URL` set to the public HTTPS API origin. Run migration `0007_better_auth.sql` before starting the updated API: it copies existing Argon2 password hashes into Better Auth credential accounts without changing account passwords. Previous custom JWT sessions expire at this migration; users sign in again. New sessions and password checks are handled by Better Auth, while API membership and role checks remain server-side.

The current local development database is stored in the ignored `vivaworkbench-api/.local-postgres` directory and runs on `127.0.0.1:55432`. The API `.env` is configured for that instance and API port `4101`, since ports `4000` and `4001` are used by other projects in this workspace (Nanambinia's web app needs `4001`). Restart PostgreSQL after a machine reboot with:

```bash
pg_ctl -D vivaworkbench-api/.local-postgres -o '-p 55432 -h 127.0.0.1' -l vivaworkbench-api/.local-postgres.log start
```

For a new setup, the compose service uses port `5432`; update `DATABASE_URL` accordingly. Keep database credentials out of `VITE_` and `EXPO_PUBLIC_` variables.

### Managed PostgreSQL with Aiven

Use a **dedicated VivaWorkbench** Aiven database and user. Put its Service URI in the API-only `DATABASE_URL`. For staging, `sslmode=require` encrypts the connection without verifying the server certificate. For production, use `sslmode=verify-full` and save the Aiven CA certificate as ignored `vivaworkbench-api/ca.pem`, set `DATABASE_CA_CERT_FILE` to its absolute path, or put its PEM in `DATABASE_CA_CERT` with newlines encoded as `\n`. The API rejects `sslmode=no-verify`; production requires the CA certificate. Set `DATABASE_POOL_MAX` and `DATABASE_AUTH_POOL_MAX` so their sum plus two rate-limit connections per API replica stays below the Aiven connection limit. Connection and statement timeouts are configured separately in the API environment.

When the API is behind a reverse proxy, set `TRUST_PROXY=true` and list only its trusted addresses or CIDR ranges in `TRUST_PROXY_CIDRS`. Otherwise leave proxy trust disabled.

Run migrations against the managed database only after confirming the intended service and backup. Synthetic seed data can be loaded into a **dedicated, empty, non-production** Aiven database by setting `SEED_DEMO_DATA=true`, a strong `SEED_ADMIN_PASSWORD`, and `SEED_TARGET` to the exact `host/database` from the Service URI. The seed refuses production mode. For a separate web/API deployment, set `VITE_API_URL` to the public HTTPS API origin and allow the web origin with `WEB_ORIGINS`. Serve web and API on the same site for strict session cookies. Mobile uses `EXPO_PUBLIC_API_URL`; never put database credentials or AI keys in either frontend environment.

## Verify

```bash
npm run typecheck
npm test
npm run build
```

## Team access and shift notes

- **Roles and permissions.** Every API check uses a permission map over a fixed catalogue (organisation, access, workforce, recruitment, participants, roster, shift_notes, finance, integrations, compliance, reports, audit). The eight built-in roles are read-only templates. Administrators create custom roles with their own permission matrix and a base role that decides record scoping (a role based on support worker only sees the member's own shifts). Members can be invited by link, moved between roles, and suspended or reactivated; suspension takes effect on the next request. Nobody can change their own access, grant permissions they do not hold, or remove the last active owner. Every change is in the audit log.
- **Shift notes.** The assigned worker writes progress notes during a shift (and up to seven days after), with wellbeing, goal progress, an incident flag and an optional voice recording, from the web ("My shifts") or the mobile app. Clock-out's completion note joins the same queue. Supervisors with `shift_notes.review` approve notes or return them with a comment; the worker edits and resubmits. Voice transcription is optional and uses OpenAI only when `AI_NOTE_EXTERNAL_PROCESSING_ENABLED=true` and the organisation is allow-listed; otherwise the recording is attached for the supervisor to play.
- Contract: [docs/API_ACCESS_AND_SHIFT_NOTES.md](./docs/API_ACCESS_AND_SHIFT_NOTES.md). Database: migration `0011_roles_and_shift_notes.sql`.

## Current implementation boundary

The current usable flow is participant creation → published assigned shift → worker clock-in → reviewed manual or AI-assisted note → clock-out. PostgreSQL-backed rate limits work across API replicas. The full product API is not built yet. Before production use it still needs:

1. email verification, password recovery and MFA (invitations are accepted through a shareable link; no email is sent yet);
2. branch/team and record-level permission rules;
3. worker eligibility, conflict checks, supervisor approval, and roster recurrence;
4. secure object storage and malware scanning for documents;
5. integration credential encryption and background jobs;
6. production deployment, device QA, backup/restore drills, and real AI-provider verification.

AI drafting sends worker-entered observations to the configured model only when `AI_NOTE_EXTERNAL_PROCESSING_ENABLED=true` and the workspace UUID is in `AI_NOTE_ALLOWED_ORGANISATIONS`; do not enable this for sensitive support data without the organisation's external-processing approval. The manual note path remains available. API rate-limit counters in `api_rate_limits` are shared through PostgreSQL; delete expired rows periodically with `DELETE FROM api_rate_limits WHERE expires_at < now() - interval '1 day';`.

## Xero integration approach

VivaWorkbench will treat Xero as an accounting destination, not the operational source of truth.

- VivaWorkbench owns shifts, timesheets, NDIS support lines and claim state.
- Approved invoices are queued and synchronised to Xero.
- Xero contact, invoice, payment and credit-note identifiers are stored as external references.
- OAuth refresh tokens are encrypted with a managed key service.
- Webhooks and scheduled reconciliation update local projections.
- Every outbound mutation has an idempotency key and retry policy.
- Rate-limit headers and `Retry-After` are respected per Xero tenant.
- Xero-derived data is excluded from AI model training.

See [PROVIDER_AI_PRODUCT_PLAN.md](./PROVIDER_AI_PRODUCT_PLAN.md) for the broader roadmap and [docs/PRD_IMPLEMENTATION_PLAN.md](./docs/PRD_IMPLEMENTATION_PLAN.md) for the ordered production build and definition of done.
