# VivaWorkbench minimal design update

## Scope

Rebuild the public homepage and operating home, using the supplied visual references for spacing and simplicity while making VivaWorkbench's own product understandable. The supplied September 2026 PRD is product context, not a claim that all of its production milestones have been delivered in this design change.

## Design decisions

- Original product-led homepage: small and medium NDIS providers, six functional areas, actual labelled demo-dashboard screenshot and a six-step onboarding-to-evidence walkthrough.
- One sans-serif family, near-white canvas, charcoal primary actions, a restrained blue accent and semantic status colours.
- Light sidebar, consistent navigation, no invented notification counts on navigation items.
- Dashboard puts role-permitted summaries, roster and exceptions ahead of AI. Four summary metrics maximum, following section 3.3 of the PRD (section 3.1 mentions five).
- One primary dashboard action, quiet refresh control, explicit empty/loading/error states and actionable workspace links.
- Demo data is labelled throughout the shell. The API dashboard no longer returns fictional operational records as live tenant information.
- Sign in opens the login form; get-started actions open registration.

## PRD boundaries

This addresses the visual shell and homepage/dashboard experience. It does not complete the full production PRD. Operational dashboard aggregation is still unavailable in API mode and is displayed honestly. Persistent roster-to-cash workflows, production AI, verified integration capabilities, MFA, five-tenant seed coverage, live contact delivery, pricing validation and release/security/accessibility gates remain separate work. Public security and other existing informational pages also need a claims review against implemented production capabilities before launch.

The homepage preview is explicitly illustrative and its walkthrough explains the intended workflow; it does not claim a completed production referral-to-cash journey. Stock photography was removed in favour of a product-specific composition. Public pages share PublicShell; active workspace pages share PageHeader and summary/control primitives. Worker onboarding and participant record views retain their existing workflows. The contact form now clearly prepares/copies an enquiry instead of pretending to deliver it. Existing user work and database schema/migrations were preserved.

## Verification

- Workspace TypeScript checks and production builds.
- Eight API tests, including authenticated dashboard access and absence of prototype operational records.
- Browser checks: homepage walkthrough/FAQ/mobile menu, sign-in, dashboard shift-form action, mobile participant navigation, sidebar collapse, and finance-role visibility.
- Desktop, tablet and phone overflow checks. These are targeted UI checks, not a full WCAG conformance audit.
