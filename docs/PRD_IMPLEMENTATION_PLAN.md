# VivaWorkbench production implementation plan

This plan translates the September 2026 NDIS product requirements document into build work for this repository. The PRD is treated as product input; repository safety, security, and engineering decisions remain governed by the project and user instructions.

## Product boundary

VivaWorkbench is an evidence-native operating system for Australian NDIS providers with approximately 5–50 workers. The first production outcome is one traceable workflow:

`referral → participant → service agreement → rostered shift → worker completion → supervisor approval → invoice/claim → reconciliation`

### MVP navigation

1. Home — today, exceptions, approvals, and five fixed role-aware measures.
2. Participants — referrals, participant records, plans, agreements, risks, notes, and documents.
3. Workforce — workers, credentials, availability, onboarding, and focused recruitment.
4. Roster — shifts, matching, conflicts, attendance, and approval.
5. Finance — timesheets, payroll preparation, invoices, claims, and reconciliation.
6. Quality — incidents, complaints, risks, controls, evidence, and audits.
7. Reports — fixed operational, payroll, finance, and audit reports.
8. Settings — organisation, access, services, supported integrations, billing, and data controls.

The configurable widget builder, performance goals, shared external inbox, generic analytics, integration marketplace, website/domain builder, and standalone AI destination do not ship in the paid-pilot navigation. AI remains contextual and human-approved inside supported workflows.

## Delivery sequence

### Phase 0 — production foundation

- Enforce the MVP information architecture and remove prototype-only navigation.
- Establish restrained, accessible Tailwind tokens and reusable page, table, form, drawer, empty, loading, and error patterns.
- Add route-level permission policy and production feature flags.
- Define module boundaries, shared API errors, pagination, idempotency, audit events, and domain-event conventions.
- Add safe environment validation, migration checks, backup/restore instructions, deterministic synthetic tenants, and CI gates.

Exit: the repository builds reproducibly, unsupported features cannot appear in production, and core patterns meet keyboard, focus, responsive, and tenant-safety checks.

### Phase 1 — participant and service foundation

- Persist referrals, participant identity, representatives, consent history, plans, funding periods, service agreements, risks, notes, and documents.
- Provide full-page participant records with contextual drawers for create/edit tasks.
- Add permission-aware search, filtering, pagination, validation, audit history, and safe empty/error states.

Exit: an authorised worker can convert a referral, complete a participant record, and activate a versioned service agreement without mock data.

### Phase 2 — workforce and eligibility

- Persist workers, employment status, availability, credentials, requirements, onboarding tasks, and evidence.
- Retain and improve the focused recruitment pipeline: job → candidate → offer → worker conversion.
- Block or warn on missing/expired eligibility using explicit policy and supervisor override audit.

Exit: a worker can only be considered for work when eligibility is explainable from source records.

### Phase 3 — roster and service delivery

- Persist shifts, recurrence, open shifts, assignments, conflicts, travel, support items, and approval state.
- Add availability, credential, continuity, fatigue, budget, price-limit, and margin checks.
- Deliver the responsive worker flow for view shift, clock in/out, reviewed note, incident, and offline queue.

Exit: a published shift can be safely delivered and completed with attributable evidence.

### Phase 4 — timesheet to cash

- Convert approved visits into timesheets, payroll-ready exports, invoice lines, claims, exceptions, payments, and reconciliation.
- Add versioned NDIS price data and effective-date calculation rules.
- Implement idempotent Xero contact/invoice sync only after credential encryption and retry infrastructure exist.

Exit: one approved service record reaches an exported/reconciled financial state without re-keying.

### Phase 5 — quality, safeguards, and evidence

- Persist incidents, complaints, risks, controls, corrective actions, evidence, deadlines, and audit packs.
- Add immutable access/change/export/AI audit events and evidence version history.
- Keep AI grounded in authorised source records, show citations and uncertainty, and require human approval for consequential output.

Exit: a provider can retrieve who did what, when, why, and from which evidence.

### Phase 6 — readiness and pilot release

- Complete WCAG 2.2 AA testing, 200% zoom, 44px touch targets, mobile/tablet layouts, performance budgets, and failure recovery.
- Add unit, integration, end-to-end, tenant-isolation, migration, security, and backup-restore tests.
- Remove production mock fallbacks, document Railway/Netlify deployment, observability, support, incident response, retention, and customer export.

Exit: release gates pass and the vertical slice is usable by five isolated synthetic provider tenants.

## Definition of done for every section

A feature is not complete when only its screen exists. It requires persisted tenant-scoped data, permission enforcement at the API, input validation, loading/empty/error states, keyboard and responsive behaviour, audit coverage for sensitive actions, automated tests, and an operational recovery path.

