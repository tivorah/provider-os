# VivaWorkbench — Product and Delivery Plan

## 1. Product thesis

VivaWorkbench is an Australian NDIS provider operating system: one secure workspace to launch, operate, grow, and remain audit-ready as an NDIS provider.

The product should not promise that software makes a provider compliant. It should make obligations visible, workflows repeatable, evidence easy to retrieve, and human decisions accountable.

Primary customer segments:

1. New and micro providers (1–10 workers): guided business setup, affordable essentials, templates, and minimal administration.
2. Growing providers (10–100 workers): rostering, workforce, claiming, payroll/accounting integrations, compliance, and profitability.
3. Complex providers (SIL/SDA, community access, support coordination, allied health): houses, 24/7 rosters, clinical records, restrictive practices, and advanced reporting.
4. Enterprise providers (100+): multi-entity, multi-site, APIs, configurable workflows, SSO, data warehouse export, and stronger governance.

Do not launch for all four at once. Start with community support providers of roughly 5–50 workers, then add SIL and clinical complexity.

## 2. The wedge: Provider Launchpad + Compliance Autopilot

The most defensible entry point is not another generic CRM. It is a guided journey from “I want to become a provider” to “my business is operational and audit-ready.”

Provider Launchpad:

- business readiness assessment by service type and registration group;
- guided setup for organisation, ABN details, policies, roles, insurance, worker checks, service agreements, incident and complaints processes;
- registration and audit preparation checklist (not submission on the provider's behalf unless an official integration permits it);
- branded document and form builder;
- website/domain setup and published service directory profile;
- first participant, first worker, first roster, first invoice, and first claim guided flows;
- migration assistant for spreadsheets and competing systems.

Compliance Autopilot:

- obligations register mapped to evidence, owners, due dates, and approval status;
- live “audit readiness” view with source evidence rather than a misleading single compliance score;
- expiring credential and policy alerts;
- incident deadline timers and escalation;
- immutable evidence history, versioned policies, attestations, and access logs;
- AI-assisted evidence gap detection with citations and mandatory human approval.

The second differentiator should be a real-time **Shift-to-Cash and Margin Guard**. Before publishing a roster, show worker cost, SCHADS implications, travel, NDIS price limit, participant budget impact, expected gross margin, and compliance conflicts. After delivery, move one approved record through timesheet, note, invoice/claim, payroll export, reconciliation, and exception handling without re-keying.

## 3. Complete product map

### A. Organisation and onboarding

- multi-tenant organisation, branches, legal entities, locations, cost centres, teams, roles;
- guided provider setup and registration-readiness workflows;
- service catalogue, registration groups, policies, delegations, insurances;
- subscriptions, billing, entitlements, feature flags;
- imports, exports, migration, and an integration marketplace.

### B. Participant CRM and service delivery

- participant profile, representatives/nominees, contacts, communication preferences, consent and revocation;
- plans, funding periods, budget categories, goals and outcomes;
- service agreements, schedules of support, e-signatures, document versions;
- intake, enquiry pipeline, referrals, waitlists, assessments, care/support plans;
- risks, alerts, allergies, communication passports, behaviour support information;
- case notes/progress notes, attachments, goal linkage and supervisor review;
- participant/family portal for schedules, budgets, documents, messages, feedback and approvals;
- exit, transfer, record retention and access-request workflows.

### C. Workforce and HR (Employment Hero-like scope, built in stages)

- applicant tracking: jobs, candidates, interview scorecards, offers and talent pools;
- onboarding/offboarding and employee records;
- contracts, classifications, qualifications, NDIS Worker Screening, WWCC/state checks, licences and expiry alerts;
- availability, leave, skills, training/LMS, competencies and supervision;
- performance, probation, incidents involving workers and corrective actions;
- timesheets, expenses, kilometre/travel records and payroll-ready exports;
- payroll initially through certified integrations; native payroll/STP only much later.

### D. Advanced rostering and mobile workforce

- drag/drop calendar, recurring rosters, templates, open shifts, swaps and approvals;
- participant-worker matching by preferences, skills, checks, continuity, availability, distance and cost;
- conflict detection, fatigue/rest rules, broken shifts, sleepovers, overtime, allowances, minimum engagements and right-to-disconnect controls;
- SIL house and 24/7 roster views, ratios, shared/group supports and handovers;
- geofenced clock-in/out with explicit policy, consent, override reason and fraud/anomaly review;
- offline-first React Native worker app;
- arrival/departure safety workflow, duress/escalation, tasks, medication prompts (when applicable), notes, incidents, handover and signatures;
- voice-to-text notes with worker review before submission, structured templates, participant-goal linkage and clear AI provenance;
- never infer sensitive clinical facts or auto-submit a generated note.

### E. Billing, claims, finance and payroll connections

- versioned NDIS support catalogue and price rules by effective date and jurisdiction;
- plan utilisation, service bookings/authorisations, delivered-versus-billable exceptions;
- invoices, credit notes, statements, remittances, cancellations, travel and non-face-to-face rules;
- bulk claim file generation/submission where officially supported, claim status, rejection workflow and reconciliation;
- self-managed, plan-managed and agency-managed billing paths;
- Xero/MYOB/QuickBooks accounting sync and Employment Hero/Xero Payroll/KeyPay-class payroll integrations;
- bank-feed/payment reconciliation through an authorised partner;
- profitability by participant, service, shift, house, worker, branch and funding period;
- payroll is not accounting: retain a double-entry accounting integration rather than building a general ledger in the MVP.

### F. Quality, safeguards and compliance

- incidents and reportable-incident classification, deadline/escalation workflow, investigation, corrective action and debrief;
- complaints and feedback, advocates, acknowledgement, investigation and resolution;
- hazards, WHS, injuries, workers compensation and return-to-work tracking;
- risk registers for organisation, participant, site, service and worker;
- restrictive-practice and behaviour-support registers where relevant, authorisations, expiry and reporting support;
- medication records and clinical governance only with qualified domain leadership;
- continuous improvement, corrective/preventive actions, audit schedule, findings and evidence packs;
- policy/document control, read-and-acknowledge, training evidence, meeting registers;
- emergency/disaster and business-continuity plans;
- conflicts of interest, gifts, secondary employment and key-person registers;
- configurable retention and legal-hold policies.

### G. Communications, growth and business operations

- shared inbox connected to Microsoft 365 and Google Workspace first;
- email compose, reply, drafts, templates, signatures, assignment, internal notes and CRM linking;
- SMS and push notifications with consent, quiet hours and delivery logs;
- secure in-app messaging for sensitive participant information;
- leads, referral partners, campaigns, conversion, service areas and capacity;
- quotes/proposals and service agreement generation;
- knowledge base, tasks, approvals, forms and workflow automation;
- domain search/purchase/renewal through a registrar reseller API;
- DNS setup through a managed provider API;
- website/landing-page builder as a later add-on.

Do not operate an email server. Connect established mailbox providers and optionally resell/provision Microsoft 365 or Google Workspace through an authorised channel. Domain ownership must remain portable and transparent to the customer.

### H. Analytics and AI

- operational: unfilled shifts, cancellations, utilisation, late notes, incidents, credential gaps;
- commercial: revenue, claim ageing, rejection rate, leakage, labour percentage, margin and cash forecast;
- participant: budget burn-rate, service continuity, goal activity and outcome measures;
- workforce: turnover, overtime, leave, training and continuity;
- natural-language analytics with row-level permission enforcement;
- AI note drafting/summarisation, document classification, roster suggestions, policy/evidence assistant and claim anomaly detection;
- tenant-controlled AI features, model/provider registry, redaction, prompt/output audit, evaluation suite, retention controls and “no training on customer data” contractual requirement;
- all consequential decisions remain human-approved and explainable.

## 4. Dashboard and widget platform

The dashboard is role-based and composable, not one universal screen.

Widget catalogue examples:

- today’s shifts, open shifts, clock-in exceptions;
- incidents awaiting action and deadline countdowns;
- expiring worker credentials;
- participant budget risks;
- claims rejected/awaiting payment;
- cash and margin snapshot;
- tasks/approvals;
- compliance evidence gaps;
- team announcements;
- AI daily briefing.

Widget capabilities:

- activate/deactivate from a catalogue;
- drag, resize, pin, remove and restore;
- personal, role-default and organisation-managed layouts;
- filters, drill-down, refresh state and date ranges;
- mobile-specific layouts;
- permission-aware data and cached aggregate endpoints;
- administrator widget builder in a later release using approved datasets, chart/table/card templates and guardrails;
- third-party widget SDK only after the permission model and API are mature.

Store versioned layout JSON per user/role, but keep widget definitions server-controlled. Never trust a widget identifier or client filter for authorisation.

## 5. Technical architecture

Recommended repositories:

- `provider-ai-backend`: TypeScript monorepo for core APIs, workers and integrations, plus a separately deployable Python/FastAPI AI/optimisation service;
- `vivaworkbench-web`: React + TypeScript web application;
- `vivaworkbench-mobile-rostering`: React Native + TypeScript, iOS and Android.

If strict repository purity is preferred, split the Python service into `provider-ai-intelligence` later. FastAPI is a Python framework; the core Node service can use NestJS or Fastify.

Frontend:

- React, TypeScript, TanStack Query for server state;
- Hookstate for small amounts of cross-page client state; keep forms local and avoid duplicating server data in Hookstate;
- React Hook Form + schema validation;
- accessible component system meeting WCAG 2.2 AA;
- grid layout library for widgets with keyboard alternatives to drag/drop;
- React Native with encrypted local storage, offline queue and explicit sync/conflict states.

Backend:

- modular monolith first, with bounded modules and an outbox/event pattern;
- PostgreSQL with `tenant_id`, row-level safeguards and separate high-risk boundaries where needed;
- Redis for cache/queues/locks, object storage for files, malware scanning and safe previews;
- background jobs for notifications, imports, claims and integrations;
- versioned REST APIs and webhooks; event schema registry before external integrations expand;
- OpenTelemetry, structured audit events, logs/metrics/traces and security monitoring;
- Australian cloud region and tested encrypted backups/restore.

Do not begin with microservices. Extract AI, document processing, notification, or integration workloads only when scaling/security boundaries justify it.

Core domain entities:

`Organisation`, `LegalEntity`, `Branch`, `User`, `Role`, `Worker`, `Participant`, `Consent`, `Plan`, `FundingPeriod`, `ServiceAgreement`, `SupportItemVersion`, `Shift`, `Visit`, `Timesheet`, `ProgressNote`, `Incident`, `Complaint`, `Risk`, `Credential`, `Invoice`, `Claim`, `Payment`, `Task`, `Document`, `AuditEvent`, `WidgetDefinition`, `DashboardLayout`, `IntegrationConnection`.

## 6. Security and privacy baseline

Security is a product stream from day one:

- Australian Privacy Principles and Notifiable Data Breaches response built into operations;
- privacy impact assessment before pilot; data map, purpose/consent records and subprocessor register;
- Australian data residency as a default customer commitment, including backups and AI processing where feasible;
- MFA/passkeys, optional SAML/OIDC SSO and SCIM for enterprise;
- RBAC plus contextual rules for participant, branch, team and record sensitivity;
- deny-by-default APIs, short sessions, device/session management and step-up authentication;
- encryption in transit and at rest; managed keys, key rotation and secrets manager;
- field-level protection/tokenisation for especially sensitive identifiers;
- append-only audit trail for view/export/change/AI actions, with tamper detection;
- secure SDLC, threat modelling, dependency/secret/static/dynamic scanning and code review;
- tenant-isolation automated tests in every release;
- annual independent penetration testing before scale and a vulnerability disclosure process;
- disaster recovery exercises, incident response playbooks and breach notification workflow;
- ISO 27001 program early; SOC 2 can follow if demanded by buyers;
- prohibit production data in development and support impersonation without approval/audit;
- granular exports, watermarking, rate limits and anomaly detection;
- retention/deletion schedules and customer exit/export process.

## 7. Build, buy, or integrate

Build as core differentiation:

- participant/workforce operational graph;
- rostering and matching;
- shift-to-cash workflow;
- compliance evidence and audit readiness;
- dashboard/widget system;
- Provider Launchpad;
- permission-aware analytics and safe AI assistance.

Integrate first:

- payroll and STP;
- general ledger/accounting and bank feeds;
- e-signatures;
- identity/SSO;
- email mailbox and calendar;
- SMS/telephony;
- maps/geocoding;
- domain registration and DNS;
- payments/direct debit;
- background checks and credential verification where APIs exist.

Do not promise until access is confirmed:

- direct NDIA/PACE claiming or participant-plan access;
- automated NDIS Commission incident/registration submission;
- real-time government worker-screening lookup;
- native STP payroll;
- native mailbox hosting.

Government portal automation must use an official API or approved integration. Do not screen-scrape or ask customers to share portal credentials.

## 8. Delivery roadmap

### Phase 0 — Validation and foundations (0–10 weeks)

- interview 25–40 providers across size/service types plus auditors, plan managers, payroll specialists, workers and participants;
- choose one initial segment and quantify its current software stack, costs, re-keying and claim leakage;
- establish advisory groups including people with disability;
- service blueprint, threat model, data classification, privacy impact assessment and regulatory counsel;
- clickable prototype for launchpad, roster, shift completion, incident and dashboard;
- integration feasibility conversations with NDIA/Commission and commercial partners;
- design system, tenancy/identity foundation, CI/CD and audit-event schema.

Exit gate: at least 5 design partners, a narrow paid pilot proposition, and confirmed access paths for every promised integration.

### Phase 1 — Operational MVP (months 3–8)

- organisation/roles, participant CRM, workers/credentials;
- service agreements and versioned support catalogue;
- web rostering, availability, conflicts and basic matching;
- offline worker app: shifts, clock-in/out, reviewed voice notes, incidents;
- timesheets, invoice and bulk claim-file workflow, accounting/payroll exports;
- incident/complaints registers, document control, alerts and audit log;
- dashboard with a curated widget catalogue and personal layouts;
- migration tools, support console and billing.

Pilot with 5–10 providers. No native payroll, mailbox hosting, DIY widgets or clinical medication module.

### Phase 2 — Commercial launch (months 9–14)

- plan budgets/utilisation, claim reconciliation and rejection workflow;
- SCHADS-aware roster cost rules validated by payroll specialists;
- Provider Launchpad and audit evidence packs;
- HR recruitment/onboarding/training;
- participant/family portal;
- Microsoft/Google shared inbox connection, SMS and e-signatures;
- configurable dashboards, role defaults and broader analytics;
- AI note quality checks, summarisation and daily operational briefing with human approval;
- ISO 27001 implementation program and independent penetration test.

### Phase 3 — Growth platform (months 15–24)

- SIL/24-7 rostering, houses, group supports and handovers;
- advanced margin guard and roster optimisation;
- domain/DNS purchase and website launch add-on;
- workflow/form builder, data warehouse export, public API and webhooks;
- multi-entity, SSO/SCIM, advanced permissions and enterprise migration;
- clinical/medication/restrictive-practice functions only with expert governance;
- official direct government integrations only as approved and available.

### Phase 4 — Ecosystem (24+ months)

- certified integration and consultant marketplace;
- guarded custom widget builder and later widget SDK;
- de-identified benchmarking with explicit governance and opt-in;
- adjacent aged care/allied health modules after the NDIS product is stable;
- consider native payroll only with ATO DSP registration, conformance, award expertise and sustained demand.

## 9. Commercial model and competition

Positioning: **the fastest, safest path from provider setup to profitable, audit-ready service delivery**.

Compete through:

- a genuinely fast, accessible user experience and excellent migration—not a longer feature checklist;
- transparent Australian pricing with free worker and participant portal access;
- tier by operational scale (participants/active workers or delivered hours), not every login;
- no-charge sandbox/trial with sample data and a guided first-week outcome;
- Australian support and implementation partners;
- public security, uptime, data residency and integration documentation;
- quarterly regulatory/support-catalogue update notes;
- evidence-based compliance workflows and strong export/portability guarantees;
- a focused segment first, measurable reduction in admin time, rejected claims and unprofitable shifts.

Illustrative pricing to validate, not final pricing:

- Launch: AUD 99–149/month for a small included usage band;
- Grow: AUD 299–499/month with automation, advanced rostering and finance;
- Scale: AUD 799+/month with SIL/multi-site/advanced governance;
- Enterprise: contracted, with SSO, data exports, SLA and implementation;
- usage-based charges only for pass-through costs such as SMS, transcription, storage or domains, disclosed at cost plus margin.

Avoid “all features unlimited for one low price”; support, messaging, storage and AI costs scale differently. Publish limits clearly.

## 10. Product metrics and release gates

North-star metric: compliant service hours delivered and reconciled through VivaWorkbench per week.

Outcome metrics:

- time from signup to first rostered and invoiced shift;
- weekly active provider organisations and worker app completion rate;
- note completion time and supervisor rejection rate;
- unfilled shifts and last-minute cancellations;
- claim first-pass acceptance and days to payment;
- roster-to-payroll/invoice exceptions and revenue leakage;
- expiring credentials caught before assignment;
- incidents acknowledged and escalated within configured deadlines;
- administrative hours per participant and gross margin visibility;
- migration completion, retention, support resolution and accessibility defects;
- security/privacy events, tenant isolation failures (target zero), recovery tests and AI override/error rates.

Every major module needs an accountable domain owner, acceptance scenarios, permission matrix, audit events, retention rule, accessibility test, threat model update and rollback plan before release.

## 11. Immediate next 30 days

1. Select the initial provider segment and recruit 5 design partners.
2. Document the end-to-end “referral to cash” and “incident to closure” workflows.
3. Validate NDIA/Commission integration access; downgrade any unconfirmed claim to manual-assisted workflow.
4. Hire/contract NDIS compliance, SCHADS/payroll, privacy/security and lived-experience advisors.
5. Prototype five screens: launchpad, participant 360, roster/margin guard, worker shift completion and compliance evidence view.
6. Define the tenancy/permissions matrix and data classification before database implementation.
7. Establish product naming/trademark and domain checks before public brand investment.
8. Turn Phase 1 into epics, acceptance criteria, architecture decisions and a costed team plan.

Suggested initial team: product lead/founder, NDIS domain lead, product designer, 2–3 TypeScript engineers, 1 React Native engineer, 1 backend/platform engineer, fractional security/privacy lead, QA/automation engineer, and Python/ML support part-time until AI demand is proven.


