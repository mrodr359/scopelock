# ScopeLock — ROADMAP.md

Target: Public launch with first paying customer in < 42 days
Rule: Nothing gets added that is not explicitly required to ship MVP Features 1–7 in SPEC.md
All dates are 2025 (starting Monday, December 9, 2025)

## Week 1 – Foundation & Onboarding (Dec 9 – Dec 15)

- [ ] Supabase project + Postgres schema (UUIDv7 PKs, all foreign keys + cascades)
- [ ] Core tables with full RLS policies:
      agency, subscription, project, scope_record, change_order, pm_integration
- [ ] Supabase Auth + social (Google + GitHub only)
- [ ] Stripe Checkout + webhook (subscription + Customer Portal)
- [ ] Agency onboarding flow (profile + default rate + T&Cs + branding + PM choice)
- [ ] Deploy Next.js 15 skeleton to Vercel + Supabase Edge Functions stub
- [ ] Tests: auth, subscription webhook, money handling (all in cents)

Deliverable by EOW: User can sign up → pay → land on empty dashboard with agency profile saved.

## Week 2 – Proposal Engine (Dec 16 – Dec 22)

- [ ] Project Intake form → save immutable `raw_scope` text
- [ ] Edge Function: /generate-proposal (Supabase Edge Functions are Deno-based and use TypeScript)
      → RAG retrieve raw_scope
      → Claude 3.5 Sonnet system prompt pack (exec summary → deliverables → exclusions → payment → change-order clause)
      → return structured JSON + markdown
- [ ] Proposal editor (Tiptap + locked disclaimer block injected server-side, contentEditable=false)
- [ ] PandaDoc template + API integration (create document from JSON + embed branding)
- [ ] Fallback: React-PDF renderer (only if PandaDoc fails)
- [ ] “Lock & Send” → PandaDoc send + webhook receiver stub
- [ ] Tests: disclaimer always present, raw_scope never changes after lock

Deliverable by EOW: User can create project → generate → lightly edit → send beautiful, branded, legally-hardened proposal.

## Week 3 – Signing Webhook & PM Sync (Dec 23 – Dec 29)

- [ ] PandaDoc webhook → mark project APPROVED + freeze scope numbering
- [ ] Task extraction logic (Claude → parse deliverables table → structured array)
- [ ] Native integrations (all in Edge Functions):
      → Jira Cloud (create issues + custom field for Scope Ref)
      → Asana (create tasks + custom fields)
      → Trello (create cards + labels + attachment with ScopeLock link)
- [ ] Every task gets:
  - Title = deliverable
  - Description = acceptance criteria + clickable ScopeLock URL
  - “Scope Ref: X.Y” in label/custom field
- [ ] Store pm_task_id + pm_task_url in new table pm_task
- [ ] Tests: 100% coverage on task creation + bidirectional linking

Deliverable by EOW: Signed contract → every deliverable instantly appears as correctly labelled task in user’s PM tool.

## Week 4 – Scope Enforcement Shield (Dec 30 – Jan 5)

- [ ] Simple client portal (/p/[projectId]) – view scope + “Request Addition” button
- [ ] Agency dashboard “New Request” button
- [ ] Edge Function /evaluate-request
      → RAG with frozen scope + request text
      → Claude returns IN_SCOPE | AMBIGUOUS | OUT_OF_SCOPE + explanation
- [ ] If OUT_OF_SCOPE:
      → auto-create change_order record
      → calculate hours × rate (cents) → new total
      → generate Change Order PDF via PandaDoc
      → send for signature
- [ ] Change Order webhook → create new PM tasks only after signed
- [ ] Profit Leak dashboard metrics (total $ protected = sum of signed Change Orders)

Deliverable by EOW: Any new request is instantly classified and out-of-scope work is 100% blocked until paid.

## Week 5 – Polish, Security Hardening & Launch (Jan 6 – Jan 12)

- [ ] Dashboard: active projects + $ protected this month + % scope complete (poll PM tool)
- [ ] Email notifications (proposal sent, signed, change order required, etc.)
- [ ] Full test suite run + Playwright E2E (onboarding → proposal → sign → tasks → change order)
- [ ] Security audit: RLS double-checked, all money paths tested, secrets in edge config only
- [ ] Marketing site live (Next.js pages router, simple landing + /pricing)
- [ ] Launch: Product Hunt + IndieHackers launch (Jan 13)
- [ ] First customer on-boarded manually if needed

Deliverable: Live at https://scopelock.app with Stripe live mode, zero technical debt, and constitution fully enforced.

## Post-Launch (Frozen until $20k MRR)

- No new features
- Only bug fixes, copy tweaks, and onboarding improvements allowed
- Every new idea goes into ICEBERG.md

We ship clean, we ship profitable, we ship on time.

## Hotfixes

- [ ] Success celebration banner + confetti after payment
