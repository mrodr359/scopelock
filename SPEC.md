# ScopeLock — SPEC.md

**Tagline:** The Proposal → Project bridge that ends scope creep forever.

---

## 1. Core Promise

ScopeLock converts raw project scope into:

- ScopeLock is a document management utility, not a legal service.
- A client-ready, legally defensible proposal
- A signed contract
- Auto-generated tasks in Jira / Asana / Trello
- A real-time shield against scope creep via AI-based out-of-scope detection and enforced Change Orders

Everything lives in one system linking proposal → contract → actual execution.

---

## 2. MVP Features (Strict Order of Implementation)

No deviations allowed.

---

### 1. Agency Onboarding

- Supabase Auth sign-up
- Stripe Checkout subscription flow
- Stripe Customer Portal
- Agency Profile:
  - Name
  - Default hourly rate (integer, cents)
  - Default T&Cs
  - Branding (logo URL, brand color)
  - Preferred PM tool (Jira / Asana / Trello)

---

### 2. Project Intake

- “Create Project” form
- Fields:
  - Project name
  - Client name + email
  - Raw scope text
- Persist to DB as `raw_scope`

---

### 3. AI Proposal Generator

User clicks “Generate Proposal” → Claude 3.5 Sonnet outputs:

- Executive summary
- Deliverables table (1.0, 1.1, 1.2…)
- Assumptions
- Exclusions
- Payment schedule
- Change-order clause
- Acceptance checkbox
- Signature block
- The generated PDF MUST include a mandatory, non-editable section near the signature block with the full legal disclaimer.

User may edit lightly → Proposal locked → PDF generated via PandaDoc (primary) or React-PDF (fallback).

---

### 4. Signing & Webhooks

- Proposal sent via PandaDoc
- Client signs
- PandaDoc webhook notifies system
- Project marked as `APPROVED`
- Scope text and numbering frozen
- Task creation process automatically begins

---

### 5. Auto-Create PM Tasks

For each line item:

- Create a task/card in chosen PM tool
- Task fields MUST include:
  - Title = deliverable
  - Description = acceptance criteria
  - Label/field: `Scope Ref: X.Y`
  - Clickable link back to ScopeLock project

Supported PM tools: Jira Cloud, Asana, Trello (strict API use; no SDKs required).

---

### 6. Out-of-Scope Detection & Change Orders

Request sources:

- Client portal
- Agency dashboard

Flow:

1. User enters request text
2. Claude compares text → frozen scope
3. Classification: `IN_SCOPE`, `AMBIGUOUS`, or `OUT_OF_SCOPE`

If `OUT_OF_SCOPE`:

- Block the request
- Auto-generate Change Order draft:
  - Additional hours
  - Cost (hours × rate in cents)
  - Updated total
- Sent for signature via PandaDoc
- Only after signature → new PM tasks generated

---

### 7. Dashboard

Displays:

- Total $ protected this month (sum Change Orders signed)
- Active projects
- Project status
- Percentage of scope completed (synced from PM tool)

---

## 3. Launch Pricing (Post-MVP)

Growth ($299/mo, unlimited projects). All other tiers are TBD until $20k MRR.

---

## 4. Post-MVP Freeze Rule

No new features until **$20k MRR** is reached.

---

END OF SPEC.md
