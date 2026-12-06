# ADR 0002: Tenant isolation and attributable actions

Status: accepted

Every customer-owned table must carry a non-null `organisation_id`, and every repository operation must receive organisation context derived from the authenticated server session. Client-provided organisation identifiers are never trusted for authorisation. Composite indexes and uniqueness rules include the organisation boundary where appropriate.

Sensitive views, exports, creates, changes, approvals, overrides, integration actions, and AI use produce append-only audit events with actor, organisation, action, target, request identifier, timestamp, and safe metadata. Tests must prove that a principal from one synthetic tenant cannot read or mutate another tenant's data.

PostgreSQL row-level security is defence in depth after connection and migration behaviour is proven; it does not replace application checks. Production data is prohibited in development and demo fixtures are deterministic and fictional.

