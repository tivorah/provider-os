# ADR 0001: Modular monolith and production product boundary

Status: accepted

VivaWorkbench will remain a TypeScript modular monolith for the operational MVP: React web, Fastify API, PostgreSQL/Drizzle persistence, and independently deployable background workers when required. Domain modules own their data and expose explicit application services; cross-module changes use transactional records and an outbox rather than direct UI coupling.

Initial modules are identity/access, participants, workforce/recruitment, roster/service delivery, finance/claims, quality/evidence, documents, reporting, integrations, and audit. AI is an adapter used by those modules, not an authority or standalone product destination.

This keeps transactions, deployment, and incident response understandable for an MVP while preserving boundaries that can later be extracted for demonstrated scale or security needs.

